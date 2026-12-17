# Bump version everywhere + add a What's new entry. Run from PsychDrugs/: python3 ../pd-dev/tools/bump_version.py <old> <new> "<title>" "<content text>"
import sys,re,datetime
old,new,title,text=sys.argv[1:5]
def sub(p,a,b):
    s=open(p).read(); assert a in s,(p,a); open(p,'w').write(s.replace(a,b,1))
sub('data/app-meta.js',f"version: '{old}'",f"version: '{new}'")
sub('sw.js',f"PREFIX + '{old}'",f"PREFIX + '{new}'")
sub('package.json',f'"version": "{old}"',f'"version": "{new}"')
sub('README.md',f'Version {old} ',f'Version {new} ')
entry=f"""window.APP_CHANGELOG = [
  {{
    version: '{new}',
    date: '{datetime.date.today().isoformat()}',
    title: {title!r},
    items: [
      {{ type: 'content', text: {text!r}, href: '#/drugs' }}
    ]
  }},"""
sub('data/changelog.js','window.APP_CHANGELOG = [',entry)
