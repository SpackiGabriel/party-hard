#!/usr/bin/env python3
"""Fetch and verify pinned, local-only upstream skill sources; no upstream execution."""
import argparse
import concurrent.futures
import fnmatch
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".skill-sources"
LOCK = json.loads((ROOT / "skills.lock.json").read_text(encoding="utf-8"))

def blob_sha(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()

def tree(spec):
    raw = subprocess.check_output(["gh", "api", "repos/" + spec["repo"] + "/git/trees/" + spec["commit"] + "?recursive=1"])
    obj = json.loads(raw)
    if obj.get("truncated"):
        raise RuntimeError("GitHub tree truncated: " + spec["repo"])
    return {entry["path"]: entry["sha"] for entry in obj["tree"] if entry["type"] == "blob" and entry.get("mode") != "120000"}

def fetch(name, path, sha):
    spec = LOCK[name]
    dest = CACHE / name / path
    if dest.is_file() and blob_sha(dest.read_bytes()) == sha:
        return
    url = "https://raw.githubusercontent.com/" + spec["repo"] + "/" + spec["commit"] + "/" + urllib.parse.quote(path)
    request = urllib.request.Request(url, headers={"User-Agent": "party-hard-skill-bootstrap"})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read()
    if blob_sha(data) != sha:
        raise RuntimeError("Integrity mismatch: " + path)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)

def sync(name):
    spec = LOCK[name]
    entries = tree(spec)
    selected = {p: s for p,s in entries.items() if any(fnmatch.fnmatchcase(p, pattern) for pattern in spec["include"])}
    if not selected:
        raise RuntimeError("No sources selected for " + name)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(lambda item: fetch(name, *item), selected.items()))
    (CACHE / name / ".manifest.json").write_text(json.dumps({"commit": spec["commit"], "files": selected}, indent=2), encoding="utf-8")
    print(f"READY {name}: {len(selected)} verified files", flush=True)

def check(name):
    spec = LOCK[name]
    manifest = CACHE / name / ".manifest.json"
    wrapper = ROOT / ".agents" / "skills" / name / "SKILL.md"
    if not wrapper.is_file() or not wrapper.read_text(encoding="utf-8").startswith(f"---\nname: {name}\n"):
        print("FAIL",name,"missing or invalid canonical skill")
        return False
    if not manifest.is_file():
        print("MISSING",name,"run sync")
        return False
    obj = json.loads(manifest.read_text(encoding="utf-8"))
    files = obj["files"]
    ok = obj["commit"] == spec["commit"] and bool(files) and all((CACHE/name/p).is_file() and blob_sha((CACHE/name/p).read_bytes()) == sha for p,sha in files.items())
    print("OK" if ok else "FAIL",name, len(files), "verified files")
    return ok

def component(name):
    # Fetch a free registry item from the pinned React Bits commit only.
    if not name or not all(c.isalnum() or c in "-_" for c in name):
        raise ValueError("Use the exact registry item name, without a path")
    entries = tree(LOCK["react-bits"])
    path = f"public/r/{name}.json"
    if path not in entries:
        raise ValueError("Item not present at pinned revision; consult registry.json")
    fetch("react-bits", path, entries[path])
    print(CACHE/"react-bits"/path)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["sync", "check", "component"])
    parser.add_argument("name", nargs="?")
    args = parser.parse_args()
    if args.action == "component":
        component(args.name)
        return
    names = [args.name] if args.name else list(LOCK)
    if any(name not in LOCK for name in names):
        parser.error("Unknown skill")
    if args.action == "sync":
        for name in names:
            sync(name)
    else:
        ok = [check(name) for name in names]
        print("Tools:", ", ".join(f"{x}={'available' if shutil.which(x) else 'missing'}" for x in ("gh","git","node","npm","python3","ffmpeg","ffprobe","blender")))
        raise SystemExit(0 if all(ok) else 1)
if __name__ == "__main__":
    main()
