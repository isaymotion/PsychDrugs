import json, sys
from openpyxl import Workbook
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.styles import Font, Alignment
A=json.load(open(sys.argv[1] if len(sys.argv)>1 else "audit.json"));rows=A["rows"]
core=set("haloperidol chlorpromazine fluphenazine flupenthixol zuclopenthixol risperidone paliperidone olanzapine quetiapine aripiprazole clozapine ziprasidone lurasidone amisulpride brexpiprazole cariprazine asenapine fluoxetine sertraline escitalopram citalopram paroxetine fluvoxamine venlafaxine desvenlafaxine duloxetine mirtazapine bupropion trazodone amitriptyline imipramine clomipramine nortriptyline vortioxetine agomelatine esketamine lithium valproate carbamazepine lamotrigine oxcarbazepine topiramate diazepam lorazepam alprazolam clonazepam midazolam chlordiazepoxide zolpidem buspirone hydroxyzine melatonin methylphenidate atomoxetine modafinil naltrexone acamprosate disulfiram buprenorphine methadone varenicline trihexyphenidyl benztropine diphenhydramine propranolol donepezil memantine rivastigmine galantamine".split())
F=[("brands","Brand names"),("approved","Approved uses"),("forms","Forms/strengths"),("start","Start dose"),("titration","Titration"),("range","Usual range"),("max","Max dose"),("half","Half-life"),("commonSE","Common SE"),("seriousSE","Serious SE"),("monitoring","Monitoring"),("interactions","Interactions"),("pregnancy","Pregnancy"),("lactation","Lactation"),("renal","Renal"),("hepatic","Hepatic"),("elderly","Elderly"),("peds","Pediatric"),("bars","SE bars")]
for r in rows:
  r["core"]=r["id"] in core
  miss=[lab for k,lab in F if not r[k]]
  r["miss"]=miss
rows.sort(key=lambda r:(not r["core"],-len(r["miss"]),r["name"].lower()))
wb=Workbook();ws=wb.active;ws.title="Drug gaps"
hdr=["Drug","Books","v1 core","Gaps","What's missing","Status","Notes"]+[l for _,l in F]+["Post-pub updates","Latest update","Book conflict"]
ws.append(hdr)
for r in rows:
  ws.append([r["name"],r["books"],"Yes" if r["core"] else "",len(r["miss"]),", ".join(r["miss"]),"To do",""]+["✓" if r[k] else "Missing" for k,_ in F]+[r["updates"] if r["books"]!="Stahl only" else "",r["lastUpdate"] or "",r["bookErr"]])
dv=DataValidation(type="list",formula1='"To do,In progress,Done,Not needed"',allow_blank=True)
ws.add_data_validation(dv);dv.add(f"F2:F{len(rows)+1}")
ws.freeze_panes="B2"
for c,w in zip("ABCDEFG",[26,12,8,6,60,12,30]):ws.column_dimensions[c].width=w
# Summary
s=wb.create_sheet("Summary")
s.append(["Field","Missing (all 255)","Missing (70 v1 core)","Missing (Kaplan drugs, 196)"])
for k,l in F:
  s.append([l,sum(1 for r in rows if not r[k]),sum(1 for r in rows if r["core"] and not r[k]),sum(1 for r in rows if r["books"]!="Stahl only" and not r[k])])
s.append([]);s.append(["Notes"])
for t in ["Data: PsychStudy drugs/data.js built 2026-12-16 (PsychStudy 1.9.0, Dec 17, 2026).",
 "Stahl-only drugs (59) carry no dosing, forms, side-effect lists, monitoring or interactions: Stahl's library is mechanism-only.",
 "Pregnancy, lactation, renal, hepatic, elderly and pediatric are found by searching each drug's record for those words; a 'Missing' means none was found, so a few may sit under another wording.",
 "Long-acting injectables: brands are named, but loading/initiation schedules (e.g. paliperidone palmitate day 1 and day 8) and oral-overlap rules are missing for paliperidone, haloperidol and fluphenazine.",
 "Drugs not in the section at all: biperiden, dexmedetomidine (agitation), droperidol, levomepromazine, thiamine (Wernicke prophylaxis). Biperiden is a common anticholinergic in Philippine practice.",
 "78 Kaplan drugs have no post-publication update; dosing and monitoring there are as of the 12th edition.",
 "Book conflicts are kept and flagged in the text (clozapine start dose and level units, iloperidone titration, lurasidone max 160 vs 120 mg)."]:
  s.append([t])
s.column_dimensions["A"].width=60
wb.save("PsychDrugs data gaps.xlsx");print(len(rows))
