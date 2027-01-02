"""Reproduce the small public archive from pinned Git objects, without executing old JS.
Run 'python3 zeitarchiv.py' in a full clone. Pages builds use the reviewed JSON offline.
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from functools import lru_cache

ROOT = Path(__file__).resolve().parent
BASE = '46d93fbac1fd39adeb5b4fe7a1654f32125bfe99'
HASHED_RELEASES = {
    '0.43.0': '7b05dc74a059f4648b855357ffa751b5f91ff7bd',
    '0.42.0': '8fcd0fd037215a6d3272a5cdddda8c84515b746b',
    '0.41.0': 'f47b0e99143abf0df83bba2caeeccf2a165cce4b',
    '0.40.0': '07d043487084b94ac439cf322d3cda23e5a26a61',
    '0.39.1': 'e02c84c95be720d1a0f7ecbc837d91efc3d6571e',
    '0.39.0': 'fd048490c81be55845401425ae0d3bcf8b51d096',
    '0.38.0': '77dfcc83e5062771229dac55ff7235432a82ce3a',
    '0.37.1': '1ec2bc4826f85302f234ca5fcb93e60243feb2c4',
    '0.35.0': 'd341e9e602e5f64d1b91e17fd2f46ff24f672b36',
    '0.36.0': '158cfd77f384733095885e72f6fdcc6865451c5c',
    '0.37.0': 'a064ca1e8166104e43515900285e4b0f2b1319a9',
}
FIRST_EXPORT = 'b144367b42d06faa424eadab7a217c8ad936dda2'
DEST = ROOT / 'zeitarchiv.json'


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


@lru_cache(maxsize=None)
def digest(oid):
    return hashlib.sha256(git('cat-file', 'blob', oid)).hexdigest()


def snapshot(rev):
    raw = git('show', rev + ':materia/manifest.json')
    m = json.loads(raw)
    for name, expected in m['sha256'].items():
        oid = git('rev-parse', rev + ':materia/' + name).decode().strip()
        if digest(oid) != expected:
            sys.exit('Abweichender Inhalt in ' + rev + ' · ' + name)
    return dict(commit=rev, manifest=hashlib.sha256(raw).hexdigest(),
                materia=m['version'], rules=m['rules'], data=m.get('dataVersion', m['data']),
                foods=m['sha256']['bls.js'], projection=m['sha256']['lebensmittel.js'],
                ruleFile=m['sha256']['regeln.js'])


def protocol_basis(m):
    """Selbe Felder für die historische und die aktuell ausgelieferte Protokolldatei."""
    return {"corrections": m["corrections"]["id"], "erratum": m["corrections"]["sha256"],
            "rules": m["rules"], "data": m["sha256"]["bls.js"],
            "projection": m["sha256"]["lebensmittel.js"],
            "ruleFile": m["sha256"]["regeln.js"], "catalog": m["sha256"]["referenzen.js"]}


def reference_version(rev):
    raw = git("show", rev + ":materia/referenzen.js").decode()
    return re.search(r"version:'([^']+)'", raw)[1]


def archive():
    revs = git('log', '--reverse', '--format=%H', BASE, '--', 'materia/manifest.json').decode().splitlines()
    history = [snapshot(rev) for rev in revs]
    if (len(revs) != 7 or len({m['foods'] for m in history}) != 1
            or history[0]['rules'] != history[1]['rules']
            or history[0]['projection'] == history[1]['projection']):
        sys.exit('Historische Daten oder Projektionen prüfen')
    versions = {}
    # Include every version since the first export. An identical manifest alone does
    # not prove that the matching paths were left untouched in the intervening commits.
    commits = git('rev-list', '--first-parent', '--reverse', FIRST_EXPORT+'^..'+BASE).decode().splitlines()
    for rev in commits:
        if snapshot(rev)['manifest'] != history[-1]['manifest']:
            sys.exit('Dateizugehörigkeit prüfen')
        template = git('show', rev + ':vorlage.html').decode()
        version = re.search(r"atlasVersion='([0-9.]+)'", template)[1]
        protocol = git('show', rev + ':protokoll.js')
        if (version in versions or b"fileFormat='Naehrstoffatlas/1'" not in protocol
                or b'bls:BLS.version,materia:Materia.version,references:materiaIndex.version' not in protocol):
            sys.exit('Referenzkennung prüfen')
        versions[version] = rev
    if len(versions) != 18 or versions['0.19.0'] != FIRST_EXPORT or versions['0.34.0'] != BASE:
        sys.exit('Archiv der Protokollversionen prüfen')
    # Die alten Manifeste (einschließlich referenzen.js) sind bis 0.34 identisch.
    previous = reference_version(BASE)
    hashed = {}
    for version, rev in HASHED_RELEASES.items():
        snapshot(rev)
        m = json.loads(git('show', rev + ':materia/manifest.json'))
        if ("atlasVersion='" + version + "'") not in git('show', rev + ':vorlage.html').decode() or (
                b'basis:{...timeBuild}' not in git('show', rev + ':protokoll.js')):
            sys.exit('Fassung mit Prüfsummen prüfen')
        hashed[version] = dict(commit=rev, materia=m['version'], references=reference_version(rev),
                               basis=protocol_basis(m))
    if hashed['0.35.0']['references'] != previous:
        sys.exit('Ersten Katalog mit Prüfsummen prüfen')
    return {'versions': versions, 'history': history, 'legacyReferences': previous, 'hashed': hashed}


if __name__ == '__main__':
    data = json.dumps(archive(), indent=2, ensure_ascii=False) + '\n'
    if sys.argv[1:] == ['--write']:
        DEST.write_text(data, encoding='utf-8')
    if DEST.read_text(encoding='utf-8') != data:
        sys.exit('Abweichendes Archiv')
    print(f'18 Protokollfassungen mit Versionsnamen, {len(HASHED_RELEASES)} mit Prüfsummen, sieben frühere Manifeste, ein BLS-Datenstand, getrennte Regeln und Projektionen verifiziert.')
