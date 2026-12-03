const LIBRARY_SOURCE_PATHS = {"parameters/C41B01A.json":"../data/records/C41B01/C41B01A.json","parameters/C41B01B.json":"../data/records/C41B01/C41B01B.json","parameters/C41B02A.json":"../data/records/C41B02/C41B02A.json","parameters/C41B02B.json":"../data/records/C41B02/C41B02B.json","parameters/C41B02C.json":"../data/records/C41B02/C41B02C.json","parameters/C41B02D.json":"../data/records/C41B02/C41B02D.json","parameters/C41B02E.json":"../data/records/C41B02/C41B02E.json","parameters/C41B03A.json":"../data/records/C41B03/C41B03A.json","parameters/C41B03B.json":"../data/records/C41B03/C41B03B.json","parameters/C41B03C.json":"../data/records/C41B03/C41B03C.json","parameters/C41B04A.json":"../data/records/C41B04/C41B04A.json","parameters/C41B04B.json":"../data/records/C41B04/C41B04B.json","parameters/C41B04C.json":"../data/records/C41B04/C41B04C.json","parameters/C41B04D.json":"../data/records/C41B04/C41B04D.json","parameters/C41B04E.json":"../data/records/C41B04/C41B04E.json","parameters/C41B04F.json":"../data/records/C41B04/C41B04F.json","parameters/D41B01A.json":"../data/records/D41B01/D41B01A.json","parameters/D41B01B.json":"../data/records/D41B01/D41B01B.json","parameters/D41B01C.json":"../data/records/D41B01/D41B01C.json","parameters/D41B01D.json":"../data/records/D41B01/D41B01D.json","parameters/D41B01E.json":"../data/records/D41B01/D41B01E.json","parameters/D41B02A1.json":"../data/records/D41B02/D41B02A1.json","parameters/D41B02A2.json":"../data/records/D41B02/D41B02A2.json","parameters/D41B02A3.json":"../data/records/D41B02/D41B02A3.json","parameters/D41B02B1.json":"../data/records/D41B02/D41B02B1.json","parameters/D41B02B2.json":"../data/records/D41B02/D41B02B2.json","parameters/D41B02B3.json":"../data/records/D41B02/D41B02B3.json","parameters/D41B02C1.json":"../data/records/D41B02/D41B02C1.json","parameters/D41B02C2.json":"../data/records/D41B02/D41B02C2.json","parameters/D41B02C3.json":"../data/records/D41B02/D41B02C3.json","parameters/D41B02D1.json":"../data/records/D41B02/D41B02D1.json","parameters/D41B02D2.json":"../data/records/D41B02/D41B02D2.json","parameters/D41B02D3.json":"../data/records/D41B02/D41B02D3.json","parameters/D41B02E1.json":"../data/records/D41B02/D41B02E1.json","parameters/D41B02E2.json":"../data/records/D41B02/D41B02E2.json","parameters/D41B02E3.json":"../data/records/D41B02/D41B02E3.json","parameters/F41B01A1.json":"../data/records/F41B01/F41B01A1.json","parameters/F41B01A2.json":"../data/records/F41B01/F41B01A2.json","parameters/F41B01A3.json":"../data/records/F41B01/F41B01A3.json","parameters/F41B01A4.json":"../data/records/F41B01/F41B01A4.json","parameters/F41B01B1.json":"../data/records/F41B01/F41B01B1.json","parameters/F41B01B2.json":"../data/records/F41B01/F41B01B2.json","parameters/F41B01B3.json":"../data/records/F41B01/F41B01B3.json","parameters/F41B01B4.json":"../data/records/F41B01/F41B01B4.json","parameters/F41B02.json":"../data/records/F41B02/F41B02.json","parameters/F41B03.json":"../data/records/F41B03/F41B03.json","parameters/F41B04.json":"../data/records/F41B04/F41B04.json","parameters/F41B05.json":"../data/records/F41B05/F41B05.json","parameters/F41B06.json":"../data/records/F41B06/F41B06.json","parameters/F41B07A.json":"../data/records/F41B07/F41B07A.json","parameters/F41B07B.json":"../data/records/F41B07/F41B07B.json","parameters/F41B08.json":"../data/records/F41B08/F41B08.json","parameters/L41B01A.json":"../data/records/L41B01/L41B01A.json","parameters/L41B01B.json":"../data/records/L41B01/L41B01B.json","parameters/L41B01C.json":"../data/records/L41B01/L41B01C.json","parameters/L41B01D.json":"../data/records/L41B01/L41B01D.json","parameters/L41B01E.json":"../data/records/L41B01/L41B01E.json","parameters/L41B01F.json":"../data/records/L41B01/L41B01F.json","parameters/L41B02.json":"../data/records/L41B02/L41B02.json","parameters/L41B03.json":"../data/records/L41B03/L41B03.json","parameters/L41B04.json":"../data/records/L41B04/L41B04.json","parameters/L41B05.json":"../data/records/L41B05/L41B05.json","parameters/P41A08.json":"../data/records/P41A08/P41A08.json","parameters/P41B01A.json":"../data/records/P41B01/P41B01A.json","parameters/P41B01B.json":"../data/records/P41B01/P41B01B.json","parameters/P41B01C.json":"../data/records/P41B01/P41B01C.json","parameters/P41B01D.json":"../data/records/P41B01/P41B01D.json","parameters/P41B01E.json":"../data/records/P41B01/P41B01E.json","parameters/P41B01F.json":"../data/records/P41B01/P41B01F.json","parameters/P41B02A1.json":"../data/records/P41B02/P41B02A1.json","parameters/P41B02A2.json":"../data/records/P41B02/P41B02A2.json","parameters/P41B02A3.json":"../data/records/P41B02/P41B02A3.json","parameters/P41B02A4.json":"../data/records/P41B02/P41B02A4.json","parameters/P41B02B1.json":"../data/records/P41B02/P41B02B1.json","parameters/P41B02B2.json":"../data/records/P41B02/P41B02B2.json","parameters/P41B02B3.json":"../data/records/P41B02/P41B02B3.json","parameters/P41B02B4.json":"../data/records/P41B02/P41B02B4.json","parameters/P41B03.json":"../data/records/P41B03/P41B03.json","parameters/P41B04.json":"../data/records/P41B04/P41B04.json","parameters/P41B05.json":"../data/records/P41B05/P41B05.json","parameters/P41B06.json":"../data/records/P41B06/P41B06.json","parameters/P41B07A.json":"../data/records/P41B07/P41B07A.json","parameters/P41B07B.json":"../data/records/P41B07/P41B07B.json","parameters/P41B08.json":"../data/records/P41B08/P41B08.json","parameters/P41B09A.json":"../data/records/P41B09/P41B09A.json","parameters/P41B09B.json":"../data/records/P41B09/P41B09B.json","parameters/P41B10.json":"../data/records/P41B10/P41B10.json","parameters/P41B11.json":"../data/records/P41B11/P41B11.json","parameters/V41B01A.json":"../data/records/V41B01/V41B01A.json","parameters/V41B01B.json":"../data/records/V41B01/V41B01B.json","parameters/V41B01C.json":"../data/records/V41B01/V41B01C.json","parameters/V41B02A.json":"../data/records/V41B02/V41B02A.json","parameters/V41B02B.json":"../data/records/V41B02/V41B02B.json","parameters/V41B02C.json":"../data/records/V41B02/V41B02C.json","parameters/V41B03A.json":"../data/records/V41B03/V41B03A.json","parameters/V41B03B.json":"../data/records/V41B03/V41B03B.json","parameters/V41B04A.json":"../data/records/V41B04/V41B04A.json","parameters/V41B04B.json":"../data/records/V41B04/V41B04B.json","parameters/V41B04C.json":"../data/records/V41B04/V41B04C.json","screenshots/C41B01A-侧视图.png":"../data/records/C41B01/C41B01A-侧视图.png","screenshots/C41B01A-俯视图.png":"../data/records/C41B01/C41B01A-俯视图.png","screenshots/C41B01B-侧视图.png":"../data/records/C41B01/C41B01B-侧视图.png","screenshots/C41B01B-俯视图.png":"../data/records/C41B01/C41B01B-俯视图.png","screenshots/C41B02A-侧视图.png":"../data/records/C41B02/C41B02A-侧视图.png","screenshots/C41B02A-俯视图.png":"../data/records/C41B02/C41B02A-俯视图.png","screenshots/C41B02B-侧视图.png":"../data/records/C41B02/C41B02B-侧视图.png","screenshots/C41B02B-俯视图.png":"../data/records/C41B02/C41B02B-俯视图.png","screenshots/C41B02C-侧视图.png":"../data/records/C41B02/C41B02C-侧视图.png","screenshots/C41B02C-俯视图.png":"../data/records/C41B02/C41B02C-俯视图.png","screenshots/C41B02D-侧视图.png":"../data/records/C41B02/C41B02D-侧视图.png","screenshots/C41B02D-俯视图.png":"../data/records/C41B02/C41B02D-俯视图.png","screenshots/C41B02E-侧视图.png":"../data/records/C41B02/C41B02E-侧视图.png","screenshots/C41B02E-俯视图.png":"../data/records/C41B02/C41B02E-俯视图.png","screenshots/C41B03A-侧视图.png":"../data/records/C41B03/C41B03A-侧视图.png","screenshots/C41B03A-俯视图.png":"../data/records/C41B03/C41B03A-俯视图.png","screenshots/C41B03B-侧视图.png":"../data/records/C41B03/C41B03B-侧视图.png","screenshots/C41B03B-俯视图.png":"../data/records/C41B03/C41B03B-俯视图.png","screenshots/C41B03C-侧视图.png":"../data/records/C41B03/C41B03C-侧视图.png","screenshots/C41B03C-俯视图.png":"../data/records/C41B03/C41B03C-俯视图.png","screenshots/C41B04A-侧视图.png":"../data/records/C41B04/C41B04A-侧视图.png","screenshots/C41B04A-俯视图.png":"../data/records/C41B04/C41B04A-俯视图.png","screenshots/C41B04B-侧视图.png":"../data/records/C41B04/C41B04B-侧视图.png","screenshots/C41B04B-俯视图.png":"../data/records/C41B04/C41B04B-俯视图.png","screenshots/C41B04C-侧视图.png":"../data/records/C41B04/C41B04C-侧视图.png","screenshots/C41B04C-俯视图.png":"../data/records/C41B04/C41B04C-俯视图.png","screenshots/C41B04D-侧视图.png":"../data/records/C41B04/C41B04D-侧视图.png","screenshots/C41B04D-俯视图.png":"../data/records/C41B04/C41B04D-俯视图.png","screenshots/C41B04E-侧视图.png":"../data/records/C41B04/C41B04E-侧视图.png","screenshots/C41B04E-俯视图.png":"../data/records/C41B04/C41B04E-俯视图.png","screenshots/C41B04F-侧视图.png":"../data/records/C41B04/C41B04F-侧视图.png","screenshots/C41B04F-俯视图.png":"../data/records/C41B04/C41B04F-俯视图.png","screenshots/D41B01A-侧视图.png":"../data/records/D41B01/D41B01A-侧视图.png","screenshots/D41B01A-俯视图.png":"../data/records/D41B01/D41B01A-俯视图.png","screenshots/D41B01B-侧视图.png":"../data/records/D41B01/D41B01B-侧视图.png","screenshots/D41B01B-俯视图.png":"../data/records/D41B01/D41B01B-俯视图.png","screenshots/D41B01C-侧视图.png":"../data/records/D41B01/D41B01C-侧视图.png","screenshots/D41B01C-俯视图.png":"../data/records/D41B01/D41B01C-俯视图.png","screenshots/D41B01D-侧视图.png":"../data/records/D41B01/D41B01D-侧视图.png","screenshots/D41B01D-俯视图.png":"../data/records/D41B01/D41B01D-俯视图.png","screenshots/D41B01E-侧视图.png":"../data/records/D41B01/D41B01E-侧视图.png","screenshots/D41B01E-俯视图.png":"../data/records/D41B01/D41B01E-俯视图.png","screenshots/D41B02A1-侧视图.png":"../data/records/D41B02/D41B02A1-侧视图.png","screenshots/D41B02A1-俯视图.png":"../data/records/D41B02/D41B02A1-俯视图.png","screenshots/D41B02A2-侧视图.png":"../data/records/D41B02/D41B02A2-侧视图.png","screenshots/D41B02A2-俯视图.png":"../data/records/D41B02/D41B02A2-俯视图.png","screenshots/D41B02A3-侧视图.png":"../data/records/D41B02/D41B02A3-侧视图.png","screenshots/D41B02A3-俯视图.png":"../data/records/D41B02/D41B02A3-俯视图.png","screenshots/D41B02B1-侧视图.png":"../data/records/D41B02/D41B02B1-侧视图.png","screenshots/D41B02B1-俯视图.png":"../data/records/D41B02/D41B02B1-俯视图.png","screenshots/D41B02B2-侧视图.png":"../data/records/D41B02/D41B02B2-侧视图.png","screenshots/D41B02B2-俯视图.png":"../data/records/D41B02/D41B02B2-俯视图.png","screenshots/D41B02B3-侧视图.png":"../data/records/D41B02/D41B02B3-侧视图.png","screenshots/D41B02B3-俯视图.png":"../data/records/D41B02/D41B02B3-俯视图.png","screenshots/D41B02C1-侧视图.png":"../data/records/D41B02/D41B02C1-侧视图.png","screenshots/D41B02C1-俯视图.png":"../data/records/D41B02/D41B02C1-俯视图.png","screenshots/D41B02C2-侧视图.png":"../data/records/D41B02/D41B02C2-侧视图.png","screenshots/D41B02C2-俯视图.png":"../data/records/D41B02/D41B02C2-俯视图.png","screenshots/D41B02C3-侧视图.png":"../data/records/D41B02/D41B02C3-侧视图.png","screenshots/D41B02C3-俯视图.png":"../data/records/D41B02/D41B02C3-俯视图.png","screenshots/D41B02D1-侧视图.png":"../data/records/D41B02/D41B02D1-侧视图.png","screenshots/D41B02D1-俯视图.png":"../data/records/D41B02/D41B02D1-俯视图.png","screenshots/D41B02D2-侧视图.png":"../data/records/D41B02/D41B02D2-侧视图.png","screenshots/D41B02D2-俯视图.png":"../data/records/D41B02/D41B02D2-俯视图.png","screenshots/D41B02D3-侧视图.png":"../data/records/D41B02/D41B02D3-侧视图.png","screenshots/D41B02D3-俯视图.png":"../data/records/D41B02/D41B02D3-俯视图.png","screenshots/D41B02E1-侧视图.png":"../data/records/D41B02/D41B02E1-侧视图.png","screenshots/D41B02E1-俯视图.png":"../data/records/D41B02/D41B02E1-俯视图.png","screenshots/D41B02E2-侧视图.png":"../data/records/D41B02/D41B02E2-侧视图.png","screenshots/D41B02E2-俯视图.png":"../data/records/D41B02/D41B02E2-俯视图.png","screenshots/D41B02E3-侧视图.png":"../data/records/D41B02/D41B02E3-侧视图.png","screenshots/D41B02E3-俯视图.png":"../data/records/D41B02/D41B02E3-俯视图.png","screenshots/F41B01A1-侧视图.png":"../data/records/F41B01/F41B01A1-侧视图.png","screenshots/F41B01A1-俯视图.png":"../data/records/F41B01/F41B01A1-俯视图.png","screenshots/F41B01A2-侧视图.png":"../data/records/F41B01/F41B01A2-侧视图.png","screenshots/F41B01A2-俯视图.png":"../data/records/F41B01/F41B01A2-俯视图.png","screenshots/F41B01A3-侧视图.png":"../data/records/F41B01/F41B01A3-侧视图.png","screenshots/F41B01A3-俯视图.png":"../data/records/F41B01/F41B01A3-俯视图.png","screenshots/F41B01A4-侧视图.png":"../data/records/F41B01/F41B01A4-侧视图.png","screenshots/F41B01A4-俯视图.png":"../data/records/F41B01/F41B01A4-俯视图.png","screenshots/F41B01B1-侧视图.png":"../data/records/F41B01/F41B01B1-侧视图.png","screenshots/F41B01B1-俯视图.png":"../data/records/F41B01/F41B01B1-俯视图.png","screenshots/F41B01B2-侧视图.png":"../data/records/F41B01/F41B01B2-侧视图.png","screenshots/F41B01B2-俯视图.png":"../data/records/F41B01/F41B01B2-俯视图.png","screenshots/F41B01B3-侧视图.png":"../data/records/F41B01/F41B01B3-侧视图.png","screenshots/F41B01B3-俯视图.png":"../data/records/F41B01/F41B01B3-俯视图.png","screenshots/F41B01B4-侧视图.png":"../data/records/F41B01/F41B01B4-侧视图.png","screenshots/F41B01B4-俯视图.png":"../data/records/F41B01/F41B01B4-俯视图.png","screenshots/F41B02-侧视图.png":"../data/records/F41B02/F41B02-侧视图.png","screenshots/F41B02-俯视图.png":"../data/records/F41B02/F41B02-俯视图.png","screenshots/F41B04-侧视图.png":"../data/records/F41B04/F41B04-侧视图.png","screenshots/F41B04-俯视图.png":"../data/records/F41B04/F41B04-俯视图.png","screenshots/F41B05-侧视图.png":"../data/records/F41B05/F41B05-侧视图.png","screenshots/F41B05-俯视图.png":"../data/records/F41B05/F41B05-俯视图.png","screenshots/F41B06-侧视图.png":"../data/records/F41B06/F41B06-侧视图.png","screenshots/F41B06-俯视图.png":"../data/records/F41B06/F41B06-俯视图.png","screenshots/L41B02-侧视图.png":"../data/records/L41B02/L41B02-侧视图.png","screenshots/L41B02-俯视图.png":"../data/records/L41B02/L41B02-俯视图.png","screenshots/L41B03-侧视图.png":"../data/records/L41B03/L41B03-侧视图.png","screenshots/L41B03-俯视图.png":"../data/records/L41B03/L41B03-俯视图.png","screenshots/V41B01A-侧视图.png":"../data/records/V41B01/V41B01A-侧视图.png","screenshots/V41B01B-侧视图.png":"../data/records/V41B01/V41B01B-侧视图.png","screenshots/V41B01C-侧视图.png":"../data/records/V41B01/V41B01C-侧视图.png","screenshots/V41B02A-侧视图.png":"../data/records/V41B02/V41B02A-侧视图.png","screenshots/V41B02B-侧视图.png":"../data/records/V41B02/V41B02B-侧视图.png","screenshots/V41B02C-侧视图.png":"../data/records/V41B02/V41B02C-侧视图.png","screenshots/V41B03A-侧视图.png":"../data/records/V41B03/V41B03A-侧视图.png","screenshots/V41B03B-侧视图.png":"../data/records/V41B03/V41B03B-侧视图.png","screenshots/V41B04A-侧视图.png":"../data/records/V41B04/V41B04A-侧视图.png","screenshots/V41B04B-侧视图.png":"../data/records/V41B04/V41B04B-侧视图.png","screenshots/V41B04C-侧视图.png":"../data/records/V41B04/V41B04C-侧视图.png","obj/C41B01A.obj":"../data/exports/OBJ/C41B01A.obj","obj/C41B01B.obj":"../data/exports/OBJ/C41B01B.obj","obj/C41B02A.obj":"../data/exports/OBJ/C41B02A.obj","obj/C41B02B.obj":"../data/exports/OBJ/C41B02B.obj","obj/C41B02C.obj":"../data/exports/OBJ/C41B02C.obj","obj/C41B02D.obj":"../data/exports/OBJ/C41B02D.obj","obj/C41B02E.obj":"../data/exports/OBJ/C41B02E.obj","obj/C41B03A.obj":"../data/exports/OBJ/C41B03A.obj","obj/C41B03B.obj":"../data/exports/OBJ/C41B03B.obj","obj/C41B03C.obj":"../data/exports/OBJ/C41B03C.obj","obj/C41B04A.obj":"../data/exports/OBJ/C41B04A.obj","obj/C41B04B.obj":"../data/exports/OBJ/C41B04B.obj","obj/C41B04C.obj":"../data/exports/OBJ/C41B04C.obj","obj/C41B04D.obj":"../data/exports/OBJ/C41B04D.obj","obj/C41B04E.obj":"../data/exports/OBJ/C41B04E.obj","obj/C41B04F.obj":"../data/exports/OBJ/C41B04F.obj","obj/D41B01A.obj":"../data/exports/OBJ/D41B01A.obj","obj/D41B01B.obj":"../data/exports/OBJ/D41B01B.obj","obj/D41B01C.obj":"../data/exports/OBJ/D41B01C.obj","obj/D41B01D.obj":"../data/exports/OBJ/D41B01D.obj","obj/D41B01E.obj":"../data/exports/OBJ/D41B01E.obj","obj/D41B02A1.obj":"../data/exports/OBJ/D41B02A1.obj","obj/D41B02A2.obj":"../data/exports/OBJ/D41B02A2.obj","obj/D41B02A3.obj":"../data/exports/OBJ/D41B02A3.obj","obj/D41B02B1.obj":"../data/exports/OBJ/D41B02B1.obj","obj/D41B02B2.obj":"../data/exports/OBJ/D41B02B2.obj","obj/D41B02B3.obj":"../data/exports/OBJ/D41B02B3.obj","obj/D41B02C1.obj":"../data/exports/OBJ/D41B02C1.obj","obj/D41B02C2.obj":"../data/exports/OBJ/D41B02C2.obj","obj/D41B02C3.obj":"../data/exports/OBJ/D41B02C3.obj","obj/D41B02D1.obj":"../data/exports/OBJ/D41B02D1.obj","obj/D41B02D2.obj":"../data/exports/OBJ/D41B02D2.obj","obj/D41B02D3.obj":"../data/exports/OBJ/D41B02D3.obj","obj/D41B02E1.obj":"../data/exports/OBJ/D41B02E1.obj","obj/D41B02E2.obj":"../data/exports/OBJ/D41B02E2.obj","obj/D41B02E3.obj":"../data/exports/OBJ/D41B02E3.obj","obj/F41B01A1.obj":"../data/exports/OBJ/F41B01A1.obj","obj/F41B01A2.obj":"../data/exports/OBJ/F41B01A2.obj","obj/F41B01A3.obj":"../data/exports/OBJ/F41B01A3.obj","obj/F41B01A4.obj":"../data/exports/OBJ/F41B01A4.obj","obj/F41B01B1.obj":"../data/exports/OBJ/F41B01B1.obj","obj/F41B01B2.obj":"../data/exports/OBJ/F41B01B2.obj","obj/F41B01B3.obj":"../data/exports/OBJ/F41B01B3.obj","obj/F41B01B4.obj":"../data/exports/OBJ/F41B01B4.obj","obj/F41B02.obj":"../data/exports/OBJ/F41B02.obj","obj/F41B03.obj":"../data/exports/OBJ/F41B03.obj","obj/F41B04.obj":"../data/exports/OBJ/F41B04.obj","obj/F41B05.obj":"../data/exports/OBJ/F41B05.obj","obj/F41B06.obj":"../data/exports/OBJ/F41B06.obj","obj/F41B07A.obj":"../data/exports/OBJ/F41B07A.obj","obj/F41B07B.obj":"../data/exports/OBJ/F41B07B.obj","obj/F41B08.obj":"../data/exports/OBJ/F41B08.obj","obj/L41B01A.obj":"../data/exports/OBJ/L41B01A.obj","obj/L41B01B.obj":"../data/exports/OBJ/L41B01B.obj","obj/L41B01C.obj":"../data/exports/OBJ/L41B01C.obj","obj/L41B01D.obj":"../data/exports/OBJ/L41B01D.obj","obj/L41B01E.obj":"../data/exports/OBJ/L41B01E.obj","obj/L41B01F.obj":"../data/exports/OBJ/L41B01F.obj","obj/L41B02.obj":"../data/exports/OBJ/L41B02.obj","obj/L41B03.obj":"../data/exports/OBJ/L41B03.obj","obj/L41B04.obj":"../data/exports/OBJ/L41B04.obj","obj/L41B05.obj":"../data/exports/OBJ/L41B05.obj","obj/P41A08.obj":"../data/exports/OBJ/P41A08.obj","obj/P41B01A.obj":"../data/exports/OBJ/P41B01A.obj","obj/P41B01B.obj":"../data/exports/OBJ/P41B01B.obj","obj/P41B01C.obj":"../data/exports/OBJ/P41B01C.obj","obj/P41B01D.obj":"../data/exports/OBJ/P41B01D.obj","obj/P41B01E.obj":"../data/exports/OBJ/P41B01E.obj","obj/P41B01F.obj":"../data/exports/OBJ/P41B01F.obj","obj/P41B02A1.obj":"../data/exports/OBJ/P41B02A1.obj","obj/P41B02A2.obj":"../data/exports/OBJ/P41B02A2.obj","obj/P41B02A3.obj":"../data/exports/OBJ/P41B02A3.obj","obj/P41B02A4.obj":"../data/exports/OBJ/P41B02A4.obj","obj/P41B02B1.obj":"../data/exports/OBJ/P41B02B1.obj","obj/P41B02B2.obj":"../data/exports/OBJ/P41B02B2.obj","obj/P41B02B3.obj":"../data/exports/OBJ/P41B02B3.obj","obj/P41B02B4.obj":"../data/exports/OBJ/P41B02B4.obj","obj/P41B03.obj":"../data/exports/OBJ/P41B03.obj","obj/P41B04.obj":"../data/exports/OBJ/P41B04.obj","obj/P41B05.obj":"../data/exports/OBJ/P41B05.obj","obj/P41B06.obj":"../data/exports/OBJ/P41B06.obj","obj/P41B07A.obj":"../data/exports/OBJ/P41B07A.obj","obj/P41B07B.obj":"../data/exports/OBJ/P41B07B.obj","obj/P41B08.obj":"../data/exports/OBJ/P41B08.obj","obj/P41B09A.obj":"../data/exports/OBJ/P41B09A.obj","obj/P41B09B.obj":"../data/exports/OBJ/P41B09B.obj","obj/P41B10.obj":"../data/exports/OBJ/P41B10.obj","obj/P41B11.obj":"../data/exports/OBJ/P41B11.obj","obj/V41B01A.obj":"../data/exports/OBJ/V41B01A.obj","obj/V41B01B.obj":"../data/exports/OBJ/V41B01B.obj","obj/V41B01C.obj":"../data/exports/OBJ/V41B01C.obj","obj/V41B02A.obj":"../data/exports/OBJ/V41B02A.obj","obj/V41B02B.obj":"../data/exports/OBJ/V41B02B.obj","obj/V41B02C.obj":"../data/exports/OBJ/V41B02C.obj","obj/V41B03A.obj":"../data/exports/OBJ/V41B03A.obj","obj/V41B03B.obj":"../data/exports/OBJ/V41B03B.obj","obj/V41B04A.obj":"../data/exports/OBJ/V41B04A.obj","obj/V41B04B.obj":"../data/exports/OBJ/V41B04B.obj","obj/V41B04C.obj":"../data/exports/OBJ/V41B04C.obj","dossiers/C41B02/3d.html":"../data/records/C41B02/3d.html","dossiers/C41B02/C41B02_钛液预热槽.glb":"../data/records/C41B02/C41B02_钛液预热槽.glb","dossiers/C41B02/C41B02_钛液预热槽.mtl":"../data/records/C41B02/C41B02_钛液预热槽.mtl","dossiers/C41B02/C41B02_钛液预热槽.obj":"../data/records/C41B02/C41B02_钛液预热槽.obj","dossiers/C41B02/index.html":"../data/records/C41B02/index.html","dossiers/C41B02/model_data.js":"../data/records/C41B02/model_data.js","dossiers/C41B02/README.md":"../data/records/C41B02/README.md","dossiers/C41B02/参数.json":"../data/records/C41B02/参数.json","dossiers/C41B02/来源_搅拌驱动详图.png":"../data/records/C41B02/来源_搅拌驱动详图.png","dossiers/D41B02/3d.html":"../data/records/D41B02/3d.html","dossiers/D41B02/D41B02_水解槽.glb":"../data/records/D41B02/D41B02_水解槽.glb","dossiers/D41B02/D41B02_水解槽.mtl":"../data/records/D41B02/D41B02_水解槽.mtl","dossiers/D41B02/D41B02_水解槽.obj":"../data/records/D41B02/D41B02_水解槽.obj","dossiers/D41B02/index.html":"../data/records/D41B02/index.html","dossiers/D41B02/model_data.js":"../data/records/D41B02/model_data.js","dossiers/D41B02/参数.json":"../data/records/D41B02/参数.json","dossiers/D41B02/来源_用户侧视图.png":"../data/records/D41B02/来源_用户侧视图.png","foundations/drawings/水解设备基础图.dxf":"../data/drawings/水解设备基础图.dxf","foundations/drawings/水解设备基础图_增补烟囱及洗涤塔钢塔架.dxf":"../data/drawings/水解设备基础图_增补烟囱及洗涤塔钢塔架.dxf","foundations/models/DXF逐项核对.md":"../data/checks/DXF逐项核对.md","foundations/models/foundation_data.js":"../data/config/foundation_data.js","foundations/models/C41B01/C41B01.glb":"../data/exports/foundations/C41B01/C41B01.glb","foundations/models/C41B01/C41B01.mtl":"../data/exports/foundations/C41B01/C41B01.mtl","foundations/models/C41B01/C41B01.obj":"../data/exports/foundations/C41B01/C41B01.obj","foundations/models/C41B01/参数.json":"../data/records/C41B01/foundations-C41B01-参数.json","foundations/models/C41B02/C41B02.glb":"../data/exports/foundations/C41B02/C41B02.glb","foundations/models/C41B02/C41B02.mtl":"../data/exports/foundations/C41B02/C41B02.mtl","foundations/models/C41B02/C41B02.obj":"../data/exports/foundations/C41B02/C41B02.obj","foundations/models/C41B02/参数.json":"../data/records/C41B02/foundations-C41B02-参数.json","foundations/models/C41B03/C41B03.glb":"../data/exports/foundations/C41B03/C41B03.glb","foundations/models/C41B03/C41B03.mtl":"../data/exports/foundations/C41B03/C41B03.mtl","foundations/models/C41B03/C41B03.obj":"../data/exports/foundations/C41B03/C41B03.obj","foundations/models/C41B03/参数.json":"../data/records/C41B03/foundations-C41B03-参数.json","foundations/models/C41B04/C41B04.glb":"../data/exports/foundations/C41B04/C41B04.glb","foundations/models/C41B04/C41B04.mtl":"../data/exports/foundations/C41B04/C41B04.mtl","foundations/models/C41B04/C41B04.obj":"../data/exports/foundations/C41B04/C41B04.obj","foundations/models/C41B04/参数.json":"../data/records/C41B04/foundations-C41B04-参数.json","foundations/models/D41B01/D41B01.glb":"../data/exports/foundations/D41B01/D41B01.glb","foundations/models/D41B01/D41B01.mtl":"../data/exports/foundations/D41B01/D41B01.mtl","foundations/models/D41B01/D41B01.obj":"../data/exports/foundations/D41B01/D41B01.obj","foundations/models/D41B01/参数.json":"../data/records/D41B01/foundations-D41B01-参数.json","foundations/models/D41B02/D41B02.glb":"../data/exports/foundations/D41B02/D41B02.glb","foundations/models/D41B02/D41B02.mtl":"../data/exports/foundations/D41B02/D41B02.mtl","foundations/models/D41B02/D41B02.obj":"../data/exports/foundations/D41B02/D41B02.obj","foundations/models/D41B02/参数.json":"../data/records/D41B02/foundations-D41B02-参数.json","foundations/models/drawing-extracts/c01.png":"../data/drawings/extracts/c01.png","foundations/models/drawing-extracts/c02.png":"../data/drawings/extracts/c02.png","foundations/models/drawing-extracts/c03.png":"../data/drawings/extracts/c03.png","foundations/models/drawing-extracts/c04.png":"../data/drawings/extracts/c04.png","foundations/models/drawing-extracts/d41.png":"../data/drawings/extracts/d41.png","foundations/models/drawing-extracts/f01.png":"../data/drawings/extracts/f01.png","foundations/models/drawing-extracts/f02.png":"../data/drawings/extracts/f02.png","foundations/models/drawing-extracts/f03.png":"../data/drawings/extracts/f03.png","foundations/models/drawing-extracts/f04.png":"../data/drawings/extracts/f04.png","foundations/models/drawing-extracts/l02.png":"../data/drawings/extracts/l02.png","foundations/models/drawing-extracts/l03.png":"../data/drawings/extracts/l03.png","foundations/models/drawing-extracts/l04.png":"../data/drawings/extracts/l04.png","foundations/models/drawing-extracts/l05.png":"../data/drawings/extracts/l05.png","foundations/models/drawing-extracts/p01.png":"../data/drawings/extracts/p01.png","foundations/models/drawing-extracts/p02.png":"../data/drawings/extracts/p02.png","foundations/models/drawing-extracts/p10.png":"../data/drawings/extracts/p10.png","foundations/models/drawing-extracts/pit.png":"../data/drawings/extracts/pit.png","foundations/models/F41B01/F41B01.glb":"../data/exports/foundations/F41B01/F41B01.glb","foundations/models/F41B01/F41B01.mtl":"../data/exports/foundations/F41B01/F41B01.mtl","foundations/models/F41B01/F41B01.obj":"../data/exports/foundations/F41B01/F41B01.obj","foundations/models/F41B01/参数.json":"../data/records/F41B01/foundations-F41B01-参数.json","foundations/models/F41B02/F41B02.glb":"../data/exports/foundations/F41B02/F41B02.glb","foundations/models/F41B02/F41B02.mtl":"../data/exports/foundations/F41B02/F41B02.mtl","foundations/models/F41B02/F41B02.obj":"../data/exports/foundations/F41B02/F41B02.obj","foundations/models/F41B02/参数.json":"../data/records/F41B02/foundations-F41B02-参数.json","foundations/models/F41B03/F41B03.glb":"../data/exports/foundations/F41B03/F41B03.glb","foundations/models/F41B03/F41B03.mtl":"../data/exports/foundations/F41B03/F41B03.mtl","foundations/models/F41B03/F41B03.obj":"../data/exports/foundations/F41B03/F41B03.obj","foundations/models/F41B03/参数.json":"../data/records/F41B03/foundations-F41B03-参数.json","foundations/models/F41B04/F41B04.glb":"../data/exports/foundations/F41B04/F41B04.glb","foundations/models/F41B04/F41B04.mtl":"../data/exports/foundations/F41B04/F41B04.mtl","foundations/models/F41B04/F41B04.obj":"../data/exports/foundations/F41B04/F41B04.obj","foundations/models/F41B04/参数.json":"../data/records/F41B04/foundations-F41B04-参数.json","foundations/models/F41B04-tower/F41B04-钢塔架.glb":"../data/exports/foundations/F41B04-tower/F41B04-钢塔架.glb","foundations/models/F41B04-tower/F41B04-钢塔架.mtl":"../data/exports/foundations/F41B04-tower/F41B04-钢塔架.mtl","foundations/models/F41B04-tower/F41B04-钢塔架.obj":"../data/exports/foundations/F41B04-tower/F41B04-钢塔架.obj","foundations/models/F41B04-tower/参数.json":"../data/records/F41B04/foundations-F41B04-tower-参数.json","foundations/models/F41B07-1/F41B07-1.glb":"../data/exports/foundations/F41B07-1/F41B07-1.glb","foundations/models/F41B07-1/F41B07-1.mtl":"../data/exports/foundations/F41B07-1/F41B07-1.mtl","foundations/models/F41B07-1/F41B07-1.obj":"../data/exports/foundations/F41B07-1/F41B07-1.obj","foundations/models/F41B07-1/参数.json":"../data/records/F41B07/foundations-F41B07-1-参数.json","foundations/models/F41B07-2/F41B07-2.glb":"../data/exports/foundations/F41B07-2/F41B07-2.glb","foundations/models/F41B07-2/F41B07-2.mtl":"../data/exports/foundations/F41B07-2/F41B07-2.mtl","foundations/models/F41B07-2/F41B07-2.obj":"../data/exports/foundations/F41B07-2/F41B07-2.obj","foundations/models/F41B07-2/参数.json":"../data/records/F41B07/foundations-F41B07-2-参数.json","foundations/models/F41B08/F41B08.glb":"../data/exports/foundations/F41B08/F41B08.glb","foundations/models/F41B08/F41B08.mtl":"../data/exports/foundations/F41B08/F41B08.mtl","foundations/models/F41B08/F41B08.obj":"../data/exports/foundations/F41B08/F41B08.obj","foundations/models/F41B08/参数.json":"../data/records/F41B08/foundations-F41B08-参数.json","foundations/models/L41B01/L41B01.glb":"../data/exports/foundations/L41B01/L41B01.glb","foundations/models/L41B01/L41B01.mtl":"../data/exports/foundations/L41B01/L41B01.mtl","foundations/models/L41B01/L41B01.obj":"../data/exports/foundations/L41B01/L41B01.obj","foundations/models/L41B01/参数.json":"../data/records/L41B01/foundations-L41B01-参数.json","foundations/models/L41B02/L41B02.glb":"../data/exports/foundations/L41B02/L41B02.glb","foundations/models/L41B02/L41B02.mtl":"../data/exports/foundations/L41B02/L41B02.mtl","foundations/models/L41B02/L41B02.obj":"../data/exports/foundations/L41B02/L41B02.obj","foundations/models/L41B02/参数.json":"../data/records/L41B02/foundations-L41B02-参数.json","foundations/models/L41B02-tower/L41B02-钢塔架.glb":"../data/exports/foundations/L41B02-tower/L41B02-钢塔架.glb","foundations/models/L41B02-tower/L41B02-钢塔架.mtl":"../data/exports/foundations/L41B02-tower/L41B02-钢塔架.mtl","foundations/models/L41B02-tower/L41B02-钢塔架.obj":"../data/exports/foundations/L41B02-tower/L41B02-钢塔架.obj","foundations/models/L41B02-tower/参数.json":"../data/records/L41B02/foundations-L41B02-tower-参数.json","foundations/models/L41B03/L41B03.glb":"../data/exports/foundations/L41B03/L41B03.glb","foundations/models/L41B03/L41B03.mtl":"../data/exports/foundations/L41B03/L41B03.mtl","foundations/models/L41B03/L41B03.obj":"../data/exports/foundations/L41B03/L41B03.obj","foundations/models/L41B03/参数.json":"../data/records/L41B03/foundations-L41B03-参数.json","foundations/models/L41B04/L41B04.glb":"../data/exports/foundations/L41B04/L41B04.glb","foundations/models/L41B04/L41B04.mtl":"../data/exports/foundations/L41B04/L41B04.mtl","foundations/models/L41B04/L41B04.obj":"../data/exports/foundations/L41B04/L41B04.obj","foundations/models/L41B04/参数.json":"../data/records/L41B04/foundations-L41B04-参数.json","foundations/models/L41B05/L41B05.glb":"../data/exports/foundations/L41B05/L41B05.glb","foundations/models/L41B05/L41B05.mtl":"../data/exports/foundations/L41B05/L41B05.mtl","foundations/models/L41B05/L41B05.obj":"../data/exports/foundations/L41B05/L41B05.obj","foundations/models/L41B05/参数.json":"../data/records/L41B05/foundations-L41B05-参数.json","foundations/models/P41B01/P41B01.glb":"../data/exports/foundations/P41B01/P41B01.glb","foundations/models/P41B01/P41B01.mtl":"../data/exports/foundations/P41B01/P41B01.mtl","foundations/models/P41B01/P41B01.obj":"../data/exports/foundations/P41B01/P41B01.obj","foundations/models/P41B01/参数.json":"../data/records/P41B01/foundations-P41B01-参数.json","foundations/models/P41B02/P41B02.glb":"../data/exports/foundations/P41B02/P41B02.glb","foundations/models/P41B02/P41B02.mtl":"../data/exports/foundations/P41B02/P41B02.mtl","foundations/models/P41B02/P41B02.obj":"../data/exports/foundations/P41B02/P41B02.obj","foundations/models/P41B02/参数.json":"../data/records/P41B02/foundations-P41B02-参数.json","foundations/models/P41B10/P41B10.glb":"../data/exports/foundations/P41B10/P41B10.glb","foundations/models/P41B10/P41B10.mtl":"../data/exports/foundations/P41B10/P41B10.mtl","foundations/models/P41B10/P41B10.obj":"../data/exports/foundations/P41B10/P41B10.obj","foundations/models/P41B10/参数.json":"../data/records/P41B10/foundations-P41B10-参数.json","foundations/models/clean-models/C41B01/C41B01.glb":"../data/exports/equipment/C41B01/C41B01.glb","foundations/models/clean-models/C41B01/C41B01.mtl":"../data/exports/equipment/C41B01/C41B01.mtl","foundations/models/clean-models/C41B01/C41B01.obj":"../data/exports/equipment/C41B01/C41B01.obj","foundations/models/clean-models/C41B01/参数.json":"../data/records/C41B01/equipment-C41B01-参数.json","foundations/models/clean-models/C41B02/C41B02.glb":"../data/exports/equipment/C41B02/C41B02.glb","foundations/models/clean-models/C41B02/C41B02.mtl":"../data/exports/equipment/C41B02/C41B02.mtl","foundations/models/clean-models/C41B02/C41B02.obj":"../data/exports/equipment/C41B02/C41B02.obj","foundations/models/clean-models/C41B02/参数.json":"../data/records/C41B02/equipment-C41B02-参数.json","foundations/models/clean-models/C41B04/C41B04.glb":"../data/exports/equipment/C41B04/C41B04.glb","foundations/models/clean-models/C41B04/C41B04.mtl":"../data/exports/equipment/C41B04/C41B04.mtl","foundations/models/clean-models/C41B04/C41B04.obj":"../data/exports/equipment/C41B04/C41B04.obj","foundations/models/clean-models/C41B04/参数.json":"../data/records/C41B04/equipment-C41B04-参数.json","foundations/models/clean-models/D41B01/D41B01.glb":"../data/exports/equipment/D41B01/D41B01.glb","foundations/models/clean-models/D41B01/D41B01.mtl":"../data/exports/equipment/D41B01/D41B01.mtl","foundations/models/clean-models/D41B01/D41B01.obj":"../data/exports/equipment/D41B01/D41B01.obj","foundations/models/clean-models/D41B01/参数.json":"../data/records/D41B01/equipment-D41B01-参数.json","foundations/models/clean-models/D41B02/D41B02.glb":"../data/exports/equipment/D41B02/D41B02.glb","foundations/models/clean-models/D41B02/D41B02.mtl":"../data/exports/equipment/D41B02/D41B02.mtl","foundations/models/clean-models/D41B02/D41B02.obj":"../data/exports/equipment/D41B02/D41B02.obj","foundations/models/clean-models/D41B02/参数.json":"../data/records/D41B02/equipment-D41B02-参数.json","foundations/models/clean-models/F41B01/F41B01.glb":"../data/exports/equipment/F41B01/F41B01.glb","foundations/models/clean-models/F41B01/F41B01.mtl":"../data/exports/equipment/F41B01/F41B01.mtl","foundations/models/clean-models/F41B01/F41B01.obj":"../data/exports/equipment/F41B01/F41B01.obj","foundations/models/clean-models/F41B01/参数.json":"../data/records/F41B01/equipment-F41B01-参数.json","foundations/models/clean-models/F41B02/F41B02.glb":"../data/exports/equipment/F41B02/F41B02.glb","foundations/models/clean-models/F41B02/F41B02.mtl":"../data/exports/equipment/F41B02/F41B02.mtl","foundations/models/clean-models/F41B02/F41B02.obj":"../data/exports/equipment/F41B02/F41B02.obj","foundations/models/clean-models/F41B02/参数.json":"../data/records/F41B02/equipment-F41B02-参数.json","foundations/models/clean-models/L41B02/L41B02.glb":"../data/exports/equipment/L41B02/L41B02.glb","foundations/models/clean-models/L41B02/L41B02.mtl":"../data/exports/equipment/L41B02/L41B02.mtl","foundations/models/clean-models/L41B02/L41B02.obj":"../data/exports/equipment/L41B02/L41B02.obj","foundations/models/clean-models/L41B02/参数.json":"../data/records/L41B02/equipment-L41B02-参数.json","foundations/models/clean-models/L41B03/L41B03.glb":"../data/exports/equipment/L41B03/L41B03.glb","foundations/models/clean-models/L41B03/L41B03.mtl":"../data/exports/equipment/L41B03/L41B03.mtl","foundations/models/clean-models/L41B03/L41B03.obj":"../data/exports/equipment/L41B03/L41B03.obj","foundations/models/clean-models/L41B03/参数.json":"../data/records/L41B03/equipment-L41B03-参数.json","foundations/models/clean-models/L41B05/L41B05.glb":"../data/exports/equipment/L41B05/L41B05.glb","foundations/models/clean-models/L41B05/L41B05.mtl":"../data/exports/equipment/L41B05/L41B05.mtl","foundations/models/clean-models/L41B05/L41B05.obj":"../data/exports/equipment/L41B05/L41B05.obj","foundations/models/clean-models/L41B05/参数.json":"../data/records/L41B05/equipment-L41B05-参数.json","foundations/models/clean-models/P41B01/P41B01.glb":"../data/exports/equipment/P41B01/P41B01.glb","foundations/models/clean-models/P41B01/P41B01.mtl":"../data/exports/equipment/P41B01/P41B01.mtl","foundations/models/clean-models/P41B01/P41B01.obj":"../data/exports/equipment/P41B01/P41B01.obj","foundations/models/clean-models/P41B01/参数.json":"../data/records/P41B01/equipment-P41B01-参数.json","foundations/models/clean-models/P41B02/P41B02.glb":"../data/exports/equipment/P41B02/P41B02.glb","foundations/models/clean-models/P41B02/P41B02.mtl":"../data/exports/equipment/P41B02/P41B02.mtl","foundations/models/clean-models/P41B02/P41B02.obj":"../data/exports/equipment/P41B02/P41B02.obj","foundations/models/clean-models/P41B02/参数.json":"../data/records/P41B02/equipment-P41B02-参数.json","foundations/models/clean-models/P41B03/P41B03.glb":"../data/exports/equipment/P41B03/P41B03.glb","foundations/models/clean-models/P41B03/P41B03.mtl":"../data/exports/equipment/P41B03/P41B03.mtl","foundations/models/clean-models/P41B03/P41B03.obj":"../data/exports/equipment/P41B03/P41B03.obj","foundations/models/clean-models/P41B03/参数.json":"../data/records/P41B03/equipment-P41B03-参数.json","foundations/models/clean-models/P41B04/P41B04.glb":"../data/exports/equipment/P41B04/P41B04.glb","foundations/models/clean-models/P41B04/P41B04.mtl":"../data/exports/equipment/P41B04/P41B04.mtl","foundations/models/clean-models/P41B04/P41B04.obj":"../data/exports/equipment/P41B04/P41B04.obj","foundations/models/clean-models/P41B04/参数.json":"../data/records/P41B04/equipment-P41B04-参数.json","foundations/models/clean-models/P41B05/P41B05.glb":"../data/exports/equipment/P41B05/P41B05.glb","foundations/models/clean-models/P41B05/P41B05.mtl":"../data/exports/equipment/P41B05/P41B05.mtl","foundations/models/clean-models/P41B05/P41B05.obj":"../data/exports/equipment/P41B05/P41B05.obj","foundations/models/clean-models/P41B05/参数.json":"../data/records/P41B05/equipment-P41B05-参数.json","foundations/models/clean-models/P41B06/P41B06.glb":"../data/exports/equipment/P41B06/P41B06.glb","foundations/models/clean-models/P41B06/P41B06.mtl":"../data/exports/equipment/P41B06/P41B06.mtl","foundations/models/clean-models/P41B06/P41B06.obj":"../data/exports/equipment/P41B06/P41B06.obj","foundations/models/clean-models/P41B06/参数.json":"../data/records/P41B06/equipment-P41B06-参数.json","foundations/models/clean-models/P41B07/P41B07.glb":"../data/exports/equipment/P41B07/P41B07.glb","foundations/models/clean-models/P41B07/P41B07.mtl":"../data/exports/equipment/P41B07/P41B07.mtl","foundations/models/clean-models/P41B07/P41B07.obj":"../data/exports/equipment/P41B07/P41B07.obj","foundations/models/clean-models/P41B07/参数.json":"../data/records/P41B07/equipment-P41B07-参数.json","foundations/models/clean-models/P41B08/P41B08.glb":"../data/exports/equipment/P41B08/P41B08.glb","foundations/models/clean-models/P41B08/P41B08.mtl":"../data/exports/equipment/P41B08/P41B08.mtl","foundations/models/clean-models/P41B08/P41B08.obj":"../data/exports/equipment/P41B08/P41B08.obj","foundations/models/clean-models/P41B08/参数.json":"../data/records/P41B08/equipment-P41B08-参数.json","foundations/models/clean-models/P41B09/P41B09.glb":"../data/exports/equipment/P41B09/P41B09.glb","foundations/models/clean-models/P41B09/P41B09.mtl":"../data/exports/equipment/P41B09/P41B09.mtl","foundations/models/clean-models/P41B09/P41B09.obj":"../data/exports/equipment/P41B09/P41B09.obj","foundations/models/clean-models/P41B09/参数.json":"../data/records/P41B09/equipment-P41B09-参数.json","foundations/models/clean-models/P41B10/P41B10.glb":"../data/exports/equipment/P41B10/P41B10.glb","foundations/models/clean-models/P41B10/P41B10.mtl":"../data/exports/equipment/P41B10/P41B10.mtl","foundations/models/clean-models/P41B10/P41B10.obj":"../data/exports/equipment/P41B10/P41B10.obj","foundations/models/clean-models/P41B10/参数.json":"../data/records/P41B10/equipment-P41B10-参数.json","foundations/models/clean-models/P41B11/P41B11.glb":"../data/exports/equipment/P41B11/P41B11.glb","foundations/models/clean-models/P41B11/P41B11.mtl":"../data/exports/equipment/P41B11/P41B11.mtl","foundations/models/clean-models/P41B11/P41B11.obj":"../data/exports/equipment/P41B11/P41B11.obj","foundations/models/clean-models/P41B11/参数.json":"../data/records/P41B11/equipment-P41B11-参数.json","schematic/index.html":"../references/schematic/index.html","schematic/ledger_data.js":"../data/config/ledger_data.js","schematic/models.js":"../data/config/models.js","schematic/viewer.html":"../references/schematic/viewer.html","schematic/设备台账对照.json":"../references/schematic/设备台账对照.json","schematic/drawings/2.水解水洗设备一览表 2026.5.21.xls":"../references/schematic/drawings/2.水解水洗设备一览表 2026.5.21.xls","schematic/drawings/3.水解工段设备布置图+2026.5.21.dxf":"../references/schematic/drawings/3.水解工段设备布置图+2026.5.21.dxf","schematic/drawings/P41B10_用户外形参考.png":"../references/schematic/drawings/P41B10_用户外形参考.png","schematic/drawings/P41B10_用户进出口参考.png":"../references/schematic/drawings/P41B10_用户进出口参考.png","schematic/drawings/水解设备模型示图_更新20261105.dxf":"../references/schematic/drawings/水解设备模型示图_更新20261105.dxf","schematic/views/C41B01_侧视.svg":"../references/schematic/views/C41B01_侧视.svg","schematic/views/C41B01_俯视.svg":"../references/schematic/views/C41B01_俯视.svg","schematic/views/C41B02_侧视.svg":"../references/schematic/views/C41B02_侧视.svg","schematic/views/C41B02_俯视.svg":"../references/schematic/views/C41B02_俯视.svg","schematic/views/C41B03_侧视.svg":"../references/schematic/views/C41B03_侧视.svg","schematic/views/C41B03_俯视.svg":"../references/schematic/views/C41B03_俯视.svg","schematic/views/C41B04_侧视.svg":"../references/schematic/views/C41B04_侧视.svg","schematic/views/C41B04_俯视.svg":"../references/schematic/views/C41B04_俯视.svg","schematic/views/cool_body_侧视.svg":"../references/schematic/views/cool_body_侧视.svg","schematic/views/cool_stand_侧视.svg":"../references/schematic/views/cool_stand_侧视.svg","schematic/views/D41B01_侧视.svg":"../references/schematic/views/D41B01_侧视.svg","schematic/views/D41B01_俯视.svg":"../references/schematic/views/D41B01_俯视.svg","schematic/views/D41B02_侧视.svg":"../references/schematic/views/D41B02_侧视.svg","schematic/views/D41B02_俯视.svg":"../references/schematic/views/D41B02_俯视.svg","schematic/views/F41B01_侧视.svg":"../references/schematic/views/F41B01_侧视.svg","schematic/views/F41B01_俯视.svg":"../references/schematic/views/F41B01_俯视.svg","schematic/views/F41B02_侧视.svg":"../references/schematic/views/F41B02_侧视.svg","schematic/views/F41B02_俯视.svg":"../references/schematic/views/F41B02_俯视.svg","schematic/views/F41B03_俯视.svg":"../references/schematic/views/F41B03_俯视.svg","schematic/views/F41B04_侧视.svg":"../references/schematic/views/F41B04_侧视.svg","schematic/views/F41B04_俯视.svg":"../references/schematic/views/F41B04_俯视.svg","schematic/views/F41B07_俯视.svg":"../references/schematic/views/F41B07_俯视.svg","schematic/views/F41B08_俯视.svg":"../references/schematic/views/F41B08_俯视.svg","schematic/views/hoist_侧视.svg":"../references/schematic/views/hoist_侧视.svg","schematic/views/L41B01_俯视.svg":"../references/schematic/views/L41B01_俯视.svg","schematic/views/L41B02_侧视.svg":"../references/schematic/views/L41B02_侧视.svg","schematic/views/L41B02_俯视.svg":"../references/schematic/views/L41B02_俯视.svg","schematic/views/L41B03_侧视.svg":"../references/schematic/views/L41B03_侧视.svg","schematic/views/L41B03_俯视.svg":"../references/schematic/views/L41B03_俯视.svg","schematic/views/L41B04_俯视.svg":"../references/schematic/views/L41B04_俯视.svg","schematic/views/L41B05_俯视.svg":"../references/schematic/views/L41B05_俯视.svg","schematic/views/P41B01_俯视.svg":"../references/schematic/views/P41B01_俯视.svg","schematic/views/P41B01_布置图量测.svg":"../references/schematic/views/P41B01_布置图量测.svg","schematic/views/P41B02_俯视.svg":"../references/schematic/views/P41B02_俯视.svg","schematic/views/P41B02_布置图量测.svg":"../references/schematic/views/P41B02_布置图量测.svg","schematic/views/P41B03_俯视.svg":"../references/schematic/views/P41B03_俯视.svg","schematic/views/P41B03_布置图量测.svg":"../references/schematic/views/P41B03_布置图量测.svg","schematic/views/P41B04_布置图量测.svg":"../references/schematic/views/P41B04_布置图量测.svg","schematic/views/P41B05_俯视.svg":"../references/schematic/views/P41B05_俯视.svg","schematic/views/P41B05_布置图量测.svg":"../references/schematic/views/P41B05_布置图量测.svg","schematic/views/P41B06_俯视.svg":"../references/schematic/views/P41B06_俯视.svg","schematic/views/P41B06_布置图量测.svg":"../references/schematic/views/P41B06_布置图量测.svg","schematic/views/P41B07_布置图量测.svg":"../references/schematic/views/P41B07_布置图量测.svg","schematic/views/P41B08_俯视.svg":"../references/schematic/views/P41B08_俯视.svg","schematic/views/P41B08_布置图量测.svg":"../references/schematic/views/P41B08_布置图量测.svg","schematic/views/P41B09_布置图量测.svg":"../references/schematic/views/P41B09_布置图量测.svg","schematic/views/P41B10_侧视.svg":"../references/schematic/views/P41B10_侧视.svg","schematic/views/P41B10_俯视.svg":"../references/schematic/views/P41B10_俯视.svg","schematic/views/P41B11_俯视.svg":"../references/schematic/views/P41B11_俯视.svg","schematic/views/P41B11_布置图量测.svg":"../references/schematic/views/P41B11_布置图量测.svg","schematic/views/pump_俯视.svg":"../references/schematic/views/pump_俯视.svg","schematic/views/五类卧式泵_共用外形.svg":"../references/schematic/views/五类卧式泵_共用外形.svg","schematic/models/C41B01/C41B01.glb":"../references/schematic/models/C41B01/C41B01.glb","schematic/models/C41B01/C41B01.mtl":"../references/schematic/models/C41B01/C41B01.mtl","schematic/models/C41B01/C41B01.obj":"../references/schematic/models/C41B01/C41B01.obj","schematic/models/C41B01/model_data.js":"../references/schematic/models/C41B01/model_data.js","schematic/models/C41B01/参数.json":"../references/schematic/models/C41B01/参数.json","schematic/models/C41B03/C41B03.glb":"../references/schematic/models/C41B03/C41B03.glb","schematic/models/C41B03/C41B03.mtl":"../references/schematic/models/C41B03/C41B03.mtl","schematic/models/C41B03/C41B03.obj":"../references/schematic/models/C41B03/C41B03.obj","schematic/models/C41B03/参数.json":"../references/schematic/models/C41B03/参数.json","schematic/models/C41B04/C41B04.glb":"../references/schematic/models/C41B04/C41B04.glb","schematic/models/C41B04/C41B04.mtl":"../references/schematic/models/C41B04/C41B04.mtl","schematic/models/C41B04/C41B04.obj":"../references/schematic/models/C41B04/C41B04.obj","schematic/models/C41B04/model_data.js":"../references/schematic/models/C41B04/model_data.js","schematic/models/C41B04/参数.json":"../references/schematic/models/C41B04/参数.json","schematic/models/D41B01/D41B01.glb":"../references/schematic/models/D41B01/D41B01.glb","schematic/models/D41B01/D41B01.mtl":"../references/schematic/models/D41B01/D41B01.mtl","schematic/models/D41B01/D41B01.obj":"../references/schematic/models/D41B01/D41B01.obj","schematic/models/D41B01/model_data.js":"../references/schematic/models/D41B01/model_data.js","schematic/models/D41B01/参数.json":"../references/schematic/models/D41B01/参数.json","schematic/models/F41B01/F41B01.glb":"../references/schematic/models/F41B01/F41B01.glb","schematic/models/F41B01/F41B01.mtl":"../references/schematic/models/F41B01/F41B01.mtl","schematic/models/F41B01/F41B01.obj":"../references/schematic/models/F41B01/F41B01.obj","schematic/models/F41B01/model_data.js":"../references/schematic/models/F41B01/model_data.js","schematic/models/F41B01/参数.json":"../references/schematic/models/F41B01/参数.json","schematic/models/F41B02/F41B02.glb":"../references/schematic/models/F41B02/F41B02.glb","schematic/models/F41B02/F41B02.mtl":"../references/schematic/models/F41B02/F41B02.mtl","schematic/models/F41B02/F41B02.obj":"../references/schematic/models/F41B02/F41B02.obj","schematic/models/F41B02/model_data.js":"../references/schematic/models/F41B02/model_data.js","schematic/models/F41B02/参数.json":"../references/schematic/models/F41B02/参数.json","schematic/models/F41B03/F41B03.glb":"../references/schematic/models/F41B03/F41B03.glb","schematic/models/F41B03/F41B03.mtl":"../references/schematic/models/F41B03/F41B03.mtl","schematic/models/F41B03/F41B03.obj":"../references/schematic/models/F41B03/F41B03.obj","schematic/models/F41B03/参数.json":"../references/schematic/models/F41B03/参数.json","schematic/models/F41B04/F41B04.glb":"../references/schematic/models/F41B04/F41B04.glb","schematic/models/F41B04/F41B04.mtl":"../references/schematic/models/F41B04/F41B04.mtl","schematic/models/F41B04/F41B04.obj":"../references/schematic/models/F41B04/F41B04.obj","schematic/models/F41B04/参数.json":"../references/schematic/models/F41B04/参数.json","schematic/models/F41B07/F41B07.glb":"../references/schematic/models/F41B07/F41B07.glb","schematic/models/F41B07/F41B07.mtl":"../references/schematic/models/F41B07/F41B07.mtl","schematic/models/F41B07/F41B07.obj":"../references/schematic/models/F41B07/F41B07.obj","schematic/models/F41B07/参数.json":"../references/schematic/models/F41B07/参数.json","schematic/models/F41B08/F41B08.glb":"../references/schematic/models/F41B08/F41B08.glb","schematic/models/F41B08/F41B08.mtl":"../references/schematic/models/F41B08/F41B08.mtl","schematic/models/F41B08/F41B08.obj":"../references/schematic/models/F41B08/F41B08.obj","schematic/models/F41B08/参数.json":"../references/schematic/models/F41B08/参数.json","schematic/models/L41B01/L41B01.glb":"../references/schematic/models/L41B01/L41B01.glb","schematic/models/L41B01/L41B01.mtl":"../references/schematic/models/L41B01/L41B01.mtl","schematic/models/L41B01/L41B01.obj":"../references/schematic/models/L41B01/L41B01.obj","schematic/models/L41B01/参数.json":"../references/schematic/models/L41B01/参数.json","schematic/models/L41B02/L41B02.glb":"../references/schematic/models/L41B02/L41B02.glb","schematic/models/L41B02/L41B02.mtl":"../references/schematic/models/L41B02/L41B02.mtl","schematic/models/L41B02/L41B02.obj":"../references/schematic/models/L41B02/L41B02.obj","schematic/models/L41B02/model_data.js":"../references/schematic/models/L41B02/model_data.js","schematic/models/L41B02/参数.json":"../references/schematic/models/L41B02/参数.json","schematic/models/L41B03/L41B03.glb":"../references/schematic/models/L41B03/L41B03.glb","schematic/models/L41B03/L41B03.mtl":"../references/schematic/models/L41B03/L41B03.mtl","schematic/models/L41B03/L41B03.obj":"../references/schematic/models/L41B03/L41B03.obj","schematic/models/L41B03/model_data.js":"../references/schematic/models/L41B03/model_data.js","schematic/models/L41B03/参数.json":"../references/schematic/models/L41B03/参数.json","schematic/models/L41B04/L41B04.glb":"../references/schematic/models/L41B04/L41B04.glb","schematic/models/L41B04/L41B04.mtl":"../references/schematic/models/L41B04/L41B04.mtl","schematic/models/L41B04/L41B04.obj":"../references/schematic/models/L41B04/L41B04.obj","schematic/models/L41B04/参数.json":"../references/schematic/models/L41B04/参数.json","schematic/models/L41B05/L41B05.glb":"../references/schematic/models/L41B05/L41B05.glb","schematic/models/L41B05/L41B05.mtl":"../references/schematic/models/L41B05/L41B05.mtl","schematic/models/L41B05/L41B05.obj":"../references/schematic/models/L41B05/L41B05.obj","schematic/models/L41B05/model_data.js":"../references/schematic/models/L41B05/model_data.js","schematic/models/L41B05/参数.json":"../references/schematic/models/L41B05/参数.json","schematic/models/P41B01/model_data.js":"../references/schematic/models/P41B01/model_data.js","schematic/models/P41B01/P41B01.glb":"../references/schematic/models/P41B01/P41B01.glb","schematic/models/P41B01/P41B01.mtl":"../references/schematic/models/P41B01/P41B01.mtl","schematic/models/P41B01/P41B01.obj":"../references/schematic/models/P41B01/P41B01.obj","schematic/models/P41B01/参数.json":"../references/schematic/models/P41B01/参数.json","schematic/models/P41B02/model_data.js":"../references/schematic/models/P41B02/model_data.js","schematic/models/P41B02/P41B02.glb":"../references/schematic/models/P41B02/P41B02.glb","schematic/models/P41B02/P41B02.mtl":"../references/schematic/models/P41B02/P41B02.mtl","schematic/models/P41B02/P41B02.obj":"../references/schematic/models/P41B02/P41B02.obj","schematic/models/P41B02/参数.json":"../references/schematic/models/P41B02/参数.json","schematic/models/P41B03/model_data.js":"../references/schematic/models/P41B03/model_data.js","schematic/models/P41B03/P41B03.glb":"../references/schematic/models/P41B03/P41B03.glb","schematic/models/P41B03/P41B03.mtl":"../references/schematic/models/P41B03/P41B03.mtl","schematic/models/P41B03/P41B03.obj":"../references/schematic/models/P41B03/P41B03.obj","schematic/models/P41B03/参数.json":"../references/schematic/models/P41B03/参数.json","schematic/models/P41B04/model_data.js":"../references/schematic/models/P41B04/model_data.js","schematic/models/P41B04/P41B04.glb":"../references/schematic/models/P41B04/P41B04.glb","schematic/models/P41B04/P41B04.mtl":"../references/schematic/models/P41B04/P41B04.mtl","schematic/models/P41B04/P41B04.obj":"../references/schematic/models/P41B04/P41B04.obj","schematic/models/P41B04/参数.json":"../references/schematic/models/P41B04/参数.json","schematic/models/P41B05/model_data.js":"../references/schematic/models/P41B05/model_data.js","schematic/models/P41B05/P41B05.glb":"../references/schematic/models/P41B05/P41B05.glb","schematic/models/P41B05/P41B05.mtl":"../references/schematic/models/P41B05/P41B05.mtl","schematic/models/P41B05/P41B05.obj":"../references/schematic/models/P41B05/P41B05.obj","schematic/models/P41B05/参数.json":"../references/schematic/models/P41B05/参数.json","schematic/models/P41B06/model_data.js":"../references/schematic/models/P41B06/model_data.js","schematic/models/P41B06/P41B06.glb":"../references/schematic/models/P41B06/P41B06.glb","schematic/models/P41B06/P41B06.mtl":"../references/schematic/models/P41B06/P41B06.mtl","schematic/models/P41B06/P41B06.obj":"../references/schematic/models/P41B06/P41B06.obj","schematic/models/P41B06/参数.json":"../references/schematic/models/P41B06/参数.json","schematic/models/P41B07/model_data.js":"../references/schematic/models/P41B07/model_data.js","schematic/models/P41B07/P41B07.glb":"../references/schematic/models/P41B07/P41B07.glb","schematic/models/P41B07/P41B07.mtl":"../references/schematic/models/P41B07/P41B07.mtl","schematic/models/P41B07/P41B07.obj":"../references/schematic/models/P41B07/P41B07.obj","schematic/models/P41B07/参数.json":"../references/schematic/models/P41B07/参数.json","schematic/models/P41B08/model_data.js":"../references/schematic/models/P41B08/model_data.js","schematic/models/P41B08/P41B08.glb":"../references/schematic/models/P41B08/P41B08.glb","schematic/models/P41B08/P41B08.mtl":"../references/schematic/models/P41B08/P41B08.mtl","schematic/models/P41B08/P41B08.obj":"../references/schematic/models/P41B08/P41B08.obj","schematic/models/P41B08/参数.json":"../references/schematic/models/P41B08/参数.json","schematic/models/P41B09/model_data.js":"../references/schematic/models/P41B09/model_data.js","schematic/models/P41B09/P41B09.glb":"../references/schematic/models/P41B09/P41B09.glb","schematic/models/P41B09/P41B09.mtl":"../references/schematic/models/P41B09/P41B09.mtl","schematic/models/P41B09/P41B09.obj":"../references/schematic/models/P41B09/P41B09.obj","schematic/models/P41B09/参数.json":"../references/schematic/models/P41B09/参数.json","schematic/models/P41B10/model_data.js":"../references/schematic/models/P41B10/model_data.js","schematic/models/P41B10/P41B10.glb":"../references/schematic/models/P41B10/P41B10.glb","schematic/models/P41B10/P41B10.mtl":"../references/schematic/models/P41B10/P41B10.mtl","schematic/models/P41B10/P41B10.obj":"../references/schematic/models/P41B10/P41B10.obj","schematic/models/P41B10/参数.json":"../references/schematic/models/P41B10/参数.json","schematic/models/P41B11/model_data.js":"../references/schematic/models/P41B11/model_data.js","schematic/models/P41B11/P41B11.glb":"../references/schematic/models/P41B11/P41B11.glb","schematic/models/P41B11/P41B11.mtl":"../references/schematic/models/P41B11/P41B11.mtl","schematic/models/P41B11/P41B11.obj":"../references/schematic/models/P41B11/P41B11.obj","schematic/models/P41B11/参数.json":"../references/schematic/models/P41B11/参数.json","schematic/models/V41B01/V41B01.glb":"../references/schematic/models/V41B01/V41B01.glb","schematic/models/V41B01/V41B01.mtl":"../references/schematic/models/V41B01/V41B01.mtl","schematic/models/V41B01/V41B01.obj":"../references/schematic/models/V41B01/V41B01.obj","schematic/models/V41B01/参数.json":"../references/schematic/models/V41B01/参数.json","schematic/models/V41B02/V41B02.glb":"../references/schematic/models/V41B02/V41B02.glb","schematic/models/V41B02/V41B02.mtl":"../references/schematic/models/V41B02/V41B02.mtl","schematic/models/V41B02/V41B02.obj":"../references/schematic/models/V41B02/V41B02.obj","schematic/models/V41B02/参数.json":"../references/schematic/models/V41B02/参数.json","schematic/models/V41B03/V41B03.glb":"../references/schematic/models/V41B03/V41B03.glb","schematic/models/V41B03/V41B03.mtl":"../references/schematic/models/V41B03/V41B03.mtl","schematic/models/V41B03/V41B03.obj":"../references/schematic/models/V41B03/V41B03.obj","schematic/models/V41B03/参数.json":"../references/schematic/models/V41B03/参数.json","schematic/models/V41B04/V41B04.glb":"../references/schematic/models/V41B04/V41B04.glb","schematic/models/V41B04/V41B04.mtl":"../references/schematic/models/V41B04/V41B04.mtl","schematic/models/V41B04/V41B04.obj":"../references/schematic/models/V41B04/V41B04.obj","schematic/models/V41B04/参数.json":"../references/schematic/models/V41B04/参数.json","snapshot/equipment-library/index.html":"../references/snapshot/equipment-library/index.html"};
function librarySourcePath(url) { const i=url.search(/[?#]/); const key=i<0?url:url.slice(0,i); return (LIBRARY_SOURCE_PATHS[key]||key)+(i<0?"":url.slice(i)); }
const DEVICE_MODEL_PATHS = {"foundations/models/clean-models/C41B01/model_data.js":"../models/C41B01/本体.js","foundations/models/C41B01/model_data.js":"../models/C41B01/基础.js","foundations/models/clean-models/C41B02/model_data.js":"../models/C41B02/本体.js","foundations/models/C41B02/model_data.js":"../models/C41B02/基础.js","schematic/models/C41B03/model_data.js":"../models/C41B03/本体.js","foundations/models/C41B03/model_data.js":"../models/C41B03/基础.js","foundations/models/clean-models/C41B04/model_data.js":"../models/C41B04/本体.js","foundations/models/C41B04/model_data.js":"../models/C41B04/基础.js","foundations/models/clean-models/D41B01/model_data.js":"../models/D41B01/本体.js","foundations/models/D41B01/model_data.js":"../models/D41B01/基础.js","foundations/models/clean-models/D41B02/model_data.js":"../models/D41B02/本体.js","foundations/models/D41B02/model_data.js":"../models/D41B02/基础.js","foundations/models/clean-models/F41B01/model_data.js":"../models/F41B01/本体.js","foundations/models/F41B01/model_data.js":"../models/F41B01/基础.js","foundations/models/clean-models/F41B02/model_data.js":"../models/F41B06/本体.js","foundations/models/F41B02/model_data.js":"../models/F41B02/基础.js","schematic/models/F41B03/model_data.js":"../models/F41B03/本体.js","foundations/models/F41B03/model_data.js":"../models/F41B03/基础.js","schematic/models/F41B04/model_data.js":"../models/F41B04/本体.js","foundations/models/F41B04/model_data.js":"../models/F41B04/基础.js","foundations/models/F41B04-tower/model_data.js":"../models/F41B04/foundation-F41B04-钢塔架.js","schematic/models/F41B07/model_data.js":"../models/F41B07/本体.js","foundations/models/F41B07-1/model_data.js":"../models/F41B07/foundation-F41B07-1.js","foundations/models/F41B07-2/model_data.js":"../models/F41B07/foundation-F41B07-2.js","foundations/models/clean-models/P41B01/model_data.js":"../models/P41B01/本体.js","foundations/models/P41B01/model_data.js":"../models/P41B01/基础.js","foundations/models/clean-models/P41B02/model_data.js":"../models/P41B02/本体.js","foundations/models/P41B02/model_data.js":"../models/P41B02/基础.js","foundations/models/clean-models/P41B03/model_data.js":"../models/P41B03/本体.js","foundations/models/clean-models/P41B04/model_data.js":"../models/P41B04/本体.js","foundations/models/clean-models/P41B05/model_data.js":"../models/P41B05/本体.js","foundations/models/clean-models/P41B06/model_data.js":"../models/P41B06/本体.js","foundations/models/clean-models/P41B07/model_data.js":"../models/P41B07/本体.js","foundations/models/clean-models/P41B08/model_data.js":"../models/P41A08/本体.js","foundations/models/clean-models/P41B09/model_data.js":"../models/P41B09/本体.js","foundations/models/clean-models/P41B10/model_data.js":"../models/P41B10/本体.js","foundations/models/P41B10/model_data.js":"../models/P41B10/基础.js","schematic/models/L41B01/model_data.js":"../models/L41B01/本体.js","foundations/models/L41B01/model_data.js":"../models/L41B01/基础.js","foundations/models/clean-models/L41B02/model_data.js":"../models/L41B02/本体.js","foundations/models/L41B02/model_data.js":"../models/L41B02/基础.js","foundations/models/L41B02-tower/model_data.js":"../models/L41B02/foundation-L41B02-钢塔架.js","foundations/models/clean-models/L41B03/model_data.js":"../models/L41B03/本体.js","foundations/models/L41B03/model_data.js":"../models/L41B03/基础.js","schematic/models/L41B04/model_data.js":"../models/L41B04/本体.js","foundations/models/L41B04/model_data.js":"../models/L41B04/基础.js","foundations/models/clean-models/L41B05/model_data.js":"../models/L41B05/本体.js","foundations/models/L41B05/model_data.js":"../models/L41B05/基础.js","schematic/models/V41B01/model_data.js":"../models/V41B01/本体.js","schematic/models/V41B02/model_data.js":"../models/V41B02/本体.js","schematic/models/V41B03/model_data.js":"../models/V41B03/本体.js","schematic/models/V41B04/model_data.js":"../models/V41B04/本体.js","schematic/models/F41B08/model_data.js":"../models/F41B08/本体.js","foundations/models/F41B08/model_data.js":"../models/F41B08/基础.js","foundations/models/clean-models/P41B11/model_data.js":"../models/P41B11/本体.js"};
'use strict';

const byId = id => document.getElementById(id);
const batch = 'schematic/';
const ledger = window.EQUIPMENT_LEDGER || {};
const rows = ledger.清单 || [];
const rowsByTag = new Map(rows.map(row=>[row.位号,row]));
const typeModels = window.BATCH_MODELS || {};
const foundationRoot = 'foundations/models/';
const foundationFolder = id => foundationRoot + id.replace(/-钢塔架$/, '-tower') + '/';
const foundationSourceRoot = 'foundations/drawings/';
const foundations = window.EQUIPMENT_FOUNDATIONS;
const archiveImages = {
  C41B02:['搅拌驱动详图','来源_搅拌驱动详图.png'],
  D41B02:['用户侧视图','来源_用户侧视图.png']
};
const list = byId('list'), detail = byId('detail'), views = byId('views');
const search = byId('search'), state = byId('state'), group = byId('group');
const foundationMode = byId('foundation-mode');
const overlay = byId('overlay'), ctx = overlay.getContext('2d');
const meshCache = new Map();
let rowTag=rows[0]?.位号, parts=[], partGroups=new Map(), dimensions, civilDimensions, selection=0, viewer;

function element(tag, text='', className='') {
  const node=document.createElement(tag);
  node.textContent=text;
  node.className=className;
  return node;
}

function link(label, url, download=false) {
  const node=element('a',label);
  node.href=librarySourcePath(url);
  if (download) node.download='';
  else { node.target='_blank'; node.rel='noopener'; }
  return node;
}

function field(parent, label, value) {
  if (value==null || value==='') return;
  const line=element('div');
  line.append(element('b',label+'　'),document.createTextNode(value));
  parent.append(line);
}

function section(parent, title) {
  const node=element('section','','section');
  node.append(element('div',title,'label'));
  parent.append(node);
  return node;
}

function disclosure(parent, title) {
  const node=element('details');
  node.append(element('summary',title));
  parent.append(node);
  return node;
}

function sources() {
  const target=byId('sources');
  target.append(element('div','2026.5.21 台账 · 工作表「'+(ledger.工作表||'水解')+'」'));
  target.append(link('完整台账对照 JSON',batch+'设备台账对照.json'));
  for (const [title,file] of [['原始 XLS 台账',ledger.台账],['新版 DXF 示图',ledger.图纸],['设备布置 DXF',ledger.布置图]]) {
    if (file) target.append(link(title,'schematic/drawings/'+encodeURIComponent(file),true));
  }
  if (foundations) target.append(link('设备基础 DXF',foundationSourceRoot+foundations.source,true));
  if (foundations?.supplemental_source) target.append(link('烟囱与洗涤塔钢塔架 DXF',foundationSourceRoot+foundations.supplemental_source,true));
  if (foundations) target.append(link('DXF 逐项核对清单',foundationRoot+'DXF逐项核对.md'));
  for (const [key,title] of Object.entries({cool_body:'冷却器本体侧视',cool_stand:'冷却器支架侧视',pump:'共用泵俯视',hoist:'葫芦共用侧视'})) {
    for (const view of Object.values(ledger.补充视图?.[key]||{})) target.append(link(title,batch+view.文件));
  }
  target.append(link('原台账汇总表',batch+'index.html'));
}

function renderList() {
  const keyword=search.value.trim().toLowerCase();
  const buttons=[];
  for (const row of rows) {
    if (state.value && state.value!==row.状态) continue;
    const fields=[row.位号,row.名称,row.台账规格,row.材料,row.建模口径或缺项];
    if (!fields.join(' ').toLowerCase().includes(keyword)) continue;
    const active=row.位号===rowTag;
    const button=element('button','',active?'active':'');
    if (active) button.setAttribute('aria-current','true');
    button.dataset.id=row.位号;
    button.append(element('strong',row.名称),
      element('small',[row.位号,row.数量+row.单位,row.状态].filter(Boolean).join(' · ')));
    button.onclick=()=>select(row.位号);
    buttons.push(button);
  }
  byId('count').textContent='显示 '+buttons.length+' / '+rows.length+' 个位号组';
  list.replaceChildren(...(buttons.length?buttons:[element('p','没有匹配的设备。','note')]));
}

function figure(label, url) {
  const fig=element('figure'), anchor=link('',url), img=element('img');
  img.alt=label;
  img.loading='lazy';
  img.onerror=()=>fig.remove();
  img.src=librarySourcePath(url);
  anchor.append(img);
  fig.append(anchor,element('figcaption',label));
  views.append(fig);
}

function typeInfo(row) {
  const entry=row?.模型入口;
  if (!entry) return null;
  const key=new URL(entry,new URL(batch,location.href)).searchParams.get('model');
  if (key && Object.hasOwn(typeModels,key)) {
    const dir=batch+'models/'+key+'/';
    const model=typeModels[key];
    const extra=model.layout?[-3*Math.PI/4,'泵端轴测']:key==='P41B10'?[Math.PI*.83,'进风侧轴测']:null;
    return {key,dir,stem:key,entry:batch+entry,model,extra};
  }
  const match=entry.match(/^\.\.\/(dossiers\/([^/]+))\/3d\.html$/);
  if (match) return {key:match[2].split('_')[0],dir:match[1]+'/',stem:match[2],entry:match[1]+'/3d.html',archive:true};
  return null;
}

function renderLedger(row, type) {
  const info=section(detail,'台账与建模依据');
  field(info,'台账位号组',row.位号);
  field(info,'数量',row.数量+row.单位);
  field(info,'台账规格',row.台账规格);
  field(info,'材料',row.材料);
  field(info,'备注',row.备注);
  field(info,'台账行',row.台账行);
  field(info,'建模状态',row.状态);
  field(info,'建模依据',row.建模口径或缺项);
  if (type?.key && type.key!==row.位号.slice(0,6)) field(info,'共用类型模型',type.key);
  if (row.附件规格?.length) {
    const panel=disclosure(info,'附件与传动规格');
    const items=element('ul');
    for (const item of row.附件规格) items.append(element('li',[item.名称,item.规格,item.型号].filter(Boolean).join(' · ')));
    panel.append(items);
  }
  const modifications=(ledger.设备图修改表水解段||[]).filter(item=>item.名称===row.名称);
  if (modifications.length) {
    const panel=disclosure(info,'设备图修改表');
    for (const item of modifications) {
      field(panel,'原表位号 / 行',item.原表位号+' / '+item.台账行);
      field(panel,'改造说明',item.改造说明);
      field(panel,'传动参数',item.传动参数);
    }
  }
  const measure=row.尺寸量测;
  if (measure) {
    const panel=disclosure(info,'布置图量测');
    for (const [key,label] of Object.entries({
      来源设备:'来源设备',布置图:'布置图',量测性质:'量测性质',布置图投影长宽_mm:'投影长 × 宽',
      模型长宽高_mm:'模型长 × 宽 × 高',出口中心_xy_mm:'出口中心 X / Y',
      出口法兰外径_mm:'出口法兰外径',进口法兰外径_mm:'进口法兰外径'
    })) {
      if (measure[key]!=null) {
        const value=Array.isArray(measure[key])?measure[key].join(' × '):measure[key];
        field(panel,label,key.endsWith('_mm')?value+' mm':value);
      }
    }
  }
  const refs=new Map();
  const add=(label,url)=>{if(url && !refs.has(url))refs.set(url,label);};
  for (const [label,view] of Object.entries(row.视图||{})) add('DXF '+label,view.文件);
  for (const [label,view] of Object.entries(type?.model?.views||{})) add('模型依据 · '+label,view.文件);
  add('布置图量测轮廓',measure?.布置图量测视图);
  add('共用外形示意',row.外形示意);
  add('外形参考图',type?.model?.reference);
  add('进出口参考图',type?.model?.portsReference);
  add('模型量测轮廓',type?.model?.layout);
  const drawings=element('div','','links');
  for (const [url,label] of refs) drawings.append(link(label,batch+url));
  const archive=archiveImages[type?.key];
  if (archive) drawings.append(link(archive[0],type.dir+archive[1]));
  if (drawings.childElementCount) info.append(drawings);
}

function renderDetail(row, type, foundationIds, civilOnly) {
  detail.replaceChildren();
  views.replaceChildren();
  if (!row) return;
  detail.append(element('div','台账位号组 · 类型模型','label'));
  detail.append(element('h2',row.名称),element('b',row.位号));
  const clean=foundations?.equipment?.[type?.key];
  const bounds=clean?.bounds||type?.model?.bounds;
  if (bounds && !civilOnly) field(detail,'设备包络 X × Y × Z',bounds.join(' × ')+' mm');
  if (type && !civilOnly) {
    const dir=clean?foundationRoot+clean.path:type.dir;
    const stem=clean?type.key:type.stem;
    const downloads=element('div','','links');
    downloads.append(link('原类型档案',type.entry),link('设备 GLB',dir+stem+'.glb',true),
      link('设备 OBJ',dir+stem+'.obj',true),link('材质 MTL',dir+stem+'.mtl',true),
      link('设备参数 JSON',dir+'参数.json'));
    detail.append(downloads);
  }
  for (const [label,view] of Object.entries(row.视图||{})) figure('DXF '+label,batch+view.文件);
  if (row.尺寸量测?.布置图量测视图) figure('布置量测',batch+row.尺寸量测.布置图量测视图);
  renderLedger(row,type);
  if (foundationIds.length) {
    const support=foundationIds.every(id=>foundations.assets[id].kind==='安装支架');
    const civil=section(detail,support?'安装支架与图纸':'基础图与模型');
    for (const id of foundationIds) {
      const data=foundations.assets[id], folder=foundationFolder(id);
      const isSupport=data.kind==='安装支架';
      const label=isSupport?'支架':'基础';
      const panel=foundationIds.length>1?disclosure(civil,data.name):civil;
      if (panel===civil) panel.append(element('b',data.name));
      field(panel,label+'尺寸',data.dimensions);
      const {above,below,blinding,label:datumLabel}=data.datum;
      field(panel,'标高基准',datumLabel);
      const segments=datumLabel.startsWith('地面')
        ?'（地上 '+above+' / 地下 '+below+' mm）'
        :'（楼面以上 '+above+' mm）';
      field(panel,'本体高度',(above+below)+' mm '+(isSupport?'':segments));
      if (blinding) field(panel,'垫层厚度',blinding+' mm，单独计量');
      field(panel,'建模与就位',data.note);
      const links=element('div','','links');
      if (data.view) links.append(link('基础图摘录',foundationRoot+data.view));
      if (data.source) links.append(link('钢塔架原图 DXF',foundationSourceRoot+data.source,true));
      if (isSupport) for (const [i,url] of (data.related_views||[]).entries()) links.append(link(i===0?'布置俯视':'布置侧视',url));
      links.append(link(label+'参数',folder+'参数.json'),
        link(label+' GLB',folder+id+'.glb',true),link(label+' OBJ',folder+id+'.obj',true),
        link(label+' MTL',folder+id+'.mtl',true));
      panel.append(links);
    }
  } else if (foundations && !row.名称.endsWith('泵') && !row.位号.startsWith('V')) {
    field(section(detail,'基础图与模型'),'资料状态','现有资料未见对应基础详图');
  }
}

function loadParts(dir) {
  if (meshCache.has(dir)) return meshCache.get(dir);
  const request=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const modelPath=dir+'model_data.js';
    script.src=DEVICE_MODEL_PATHS[modelPath] || librarySourcePath(modelPath);
    script.onload=()=>{
      const mesh=window.MODEL_PARTS;
      delete window.MODEL_PARTS;
      script.remove();
      if (mesh?.length) resolve(mesh);
      else reject(new Error('Missing mesh parts'));
    };
    script.onerror=()=>{script.remove();reject(new Error('Model script failed'));};
    document.head.append(script);
  });
  meshCache.set(dir,request);
  request.catch(()=>meshCache.delete(dir));
  return request;
}

function setMessage(text) {
  const node=byId('preview-message');
  node.textContent=text;
  node.hidden=!text;
}

function changeParts() {
  viewer?.setParts(partGroups.get(group.value)??parts);
}

function collectPartGroups(mesh, archive) {
  const groups=new Map();
  if (archive) {
    // Match the Chinese categories and component scopes of the tank archives.
    const categories=[
      ['基础与支脚',/^(Leg|Pad)_/],
      ['槽体',/^Tank_(shell|flat)/],
      ['槽盖',/^(Tank_cover|Lid_)/],
      ['槽顶搅拌总成',/^(01_|02_|03_Intermediate_shaft$|06_)/],
      ['开窗支架与轴座',/^06_/],
      ['驱动组件',/^(01|02)_/],
      ['双端对称中间轴',/^03_Intermediate_shaft$/],
      ['接口',/^接口_/]
    ];
    if (mesh.some(part=>/^Impeller_/.test(part.name))) {
      categories.splice(6,0,['轴与叶轮',/^(Agitator_|Impeller_|03_Intermediate_shaft$)/]);
    }
    for (const [label,pattern] of categories) {
      const matched=mesh.filter(part=>pattern.test(part.name));
      if (matched.length) groups.set(label,matched);
    }
  } else {
    for (const part of mesh) {
      const label=part.name==='支撑_换热器托耳'?'换热器托耳':part.name.split('_')[0];
      if (!groups.has(label)) groups.set(label,[]);
      groups.get(label).push(part);
    }
  }
  return groups;
}

function meshBounds(mesh) {
  const min=[Infinity,Infinity,Infinity], max=[-Infinity,-Infinity,-Infinity];
  for (const part of mesh) for (const point of part.vertices) {
    point.forEach((value,i)=>{min[i]=Math.min(min[i],value);max[i]=Math.max(max[i],value);});
  }
  return {min,max};
}

async function select(id) {
  const token=++selection;
  rowTag=id;
  const row=rowsByTag.get(id);
  const type=typeInfo(row);
  const tag=id?.slice(0,6);
  const foundationIds=row?.名称.endsWith('泵')?[]:foundations?.tags[tag] || [];
  const civilOnly=foundations?.civilOnly?.includes(tag);
  renderList();
  renderDetail(row,type,foundationIds,civilOnly);
  byId('details').scrollTop=0;
  byId('dimensions').hidden=true;
  byId('extra-view').hidden=true;
  group.hidden=true;
  group.replaceChildren(new Option('全部部件',''));
  foundationMode.hidden=true;
  foundationMode.replaceChildren(...(civilOnly?[]:[new Option('仅设备','')]));
  foundationMode.onchange=null;
  parts=[];
  partGroups.clear();
  dimensions=civilDimensions=null;
  if (!viewer) {setMessage('当前浏览器无法启用 WebGL，可在详情中下载模型。');return;}
  viewer.setParts([]);
  if (!type) {
    setMessage('此位号组的类型模型待补。');
    return;
  }
  setMessage('正在载入类型模型…');
  try {
    const clean=foundations?.equipment?.[type.key];
    const loaded=civilOnly?[]:await loadParts(clean?foundationRoot+clean.path:type.dir);
    if (token!==selection) return;
    const shell=loaded.find(part=>/^(Tank_shell(?:_|$)|本体_(筒壳|直筒段|烟囱直筒)$)/.test(part.name));
    const equipmentDimensions=loaded.length?{...meshBounds(shell?[shell]:loaded),cylindrical:Boolean(shell)}:null;
    byId('dimensions').hidden=false;
    if (loaded.length) {
      setDisplay(loaded,collectPartGroups(loaded,type.archive),equipmentDimensions);
      setMessage('');
    }
    if (foundationIds.length) {
      const mountKeys=foundationIds.filter(key=>foundations.assets[key].mount);
      const mounted=mountKeys.find(key=>foundations.assets[key].companion)||mountKeys[0];
      const combinedModes=new Map();
      for (const key of mounted?[mounted,...mountKeys.filter(key=>key!==mounted)]:[]) {
        const asset=foundations.assets[key];
        const mode=key===mounted?'combined':'combined:'+key;
        const label=asset.combined_label||(asset.kind==='安装支架'?'设备与支架':'设备与基础');
        combinedModes.set(mode,key);
        foundationMode.add(new Option(label,mode),combinedModes.size-1);
      }
      for (const key of foundationIds) {
        const asset=foundations.assets[key];
        foundationMode.add(new Option(foundationIds.length>1?asset.name:asset.kind==='安装支架'?'仅支架':'仅基础',key));
      }
      foundationMode.hidden=false;
      let viewRequest=0;
      foundationMode.onchange=async()=>{
        const request=++viewRequest;
        const value=foundationMode.value;
        if (!value) {
          setDisplay(loaded,collectPartGroups(loaded,type.archive),equipmentDimensions);
          setMessage('');
          return;
        }
        const combined=combinedModes.has(value);
        const key=combinedModes.get(value)||value;
        const config=foundations.assets[key];
        try {
          const civil=await loadParts(foundationFolder(key));
          const companion=combined&&config.companion?foundations.assets[config.companion]:null;
          const base=companion?placeParts(await loadParts(foundationFolder(config.companion)),companion.mount):[];
          const fixtures=combined&&config.fixture_prefix
            ?(await loadParts(type.dir)).filter(part=>part.name.startsWith(config.fixture_prefix)):[];
          if (token!==selection || request!==viewRequest) return;
          if (combined) {
            const placed=placeParts(civil,config.mount);
            const equipment=config.offsets?config.offsets.flatMap((offset,i)=>
              placeParts(loaded,offset,config.mirror_y_indices?.includes(i))):loaded;
            const groups=collectPartGroups(equipment,type.archive);
            groups.set(config.kind==='安装支架'?'安装支架':'图纸基础',placed);
            if (base.length) groups.set('图纸基础',base);
            if (fixtures.length) groups.set('安装鞍座',fixtures);
            const bounds=config.offsets?{
              ...equipmentDimensions,
              min:equipmentDimensions.min.map((value,i)=>value+config.offsets[0][i]),
              max:equipmentDimensions.max.map((value,i)=>value+config.offsets[0][i])
            }:equipmentDimensions;
            setDisplay([...equipment,...fixtures,...placed,...base],groups,bounds,foundationLevels(placed,config,config.mount[2]));
          } else {
            setDisplay(civil,collectPartGroups(civil,false),null,foundationLevels(civil,config));
          }
          setMessage('');
        } catch (error) {
          if (token!==selection || request!==viewRequest) return;
          foundationMode.value='';
          setDisplay(loaded,collectPartGroups(loaded,type.archive),equipmentDimensions);
          setMessage('基础预览加载失败，可在详情中下载基础模型。');
          console.error(error);
        }
      };
      if (mounted || civilOnly) {
        foundationMode.value=mounted?'combined':foundationIds[0];
        await foundationMode.onchange();
        if (token!==selection) return;
      }
    }
    if (type.extra) {
      const [yaw,name]=type.extra;
      const button=byId('extra-view');
      button.textContent=name;
      button.hidden=false;
      button.onclick=()=>viewer.view(yaw,.36,name);
    }
  } catch (error) {
    if (token!==selection) return;
    parts=[];
    viewer.setParts(parts);
    setMessage('模型预览加载失败，可在详情中打开原档案。');
    console.error(error);
  }
}

function placeParts(mesh, [dx,dy,dz], mirrorY=false) {
  const sign=mirrorY?-1:1;
  return mesh.map(part=>{
    const vertices=part.vertices.map(([x,y,z])=>[x+dx,sign*y+dy,z+dz]);
    if (!mirrorY) return {...part,vertices};
    const faces=part.faces.map(face=>face.slice().reverse());
    const normals=part.normals?.map(face=>face.slice().reverse().map(([x,y,z])=>[x,-y,z]));
    return {...part,vertices,faces,normals};
  });
}

function foundationLevels(mesh, config, dz=0) {
  const body=mesh.filter(part=>!part.name.includes('垫层') && !part.name.startsWith('地脚螺栓_'));
  const round=config.kind!=='安装支架'&&(mesh.some(part=>part.name==='基础_混凝土肋1')||config.dimensions.includes('Ø'));
  const {datum}=config;
  return {...meshBounds(body),cylindrical:round,datum,
    z:datum.z+dz,top:datum.top+dz,bottom:datum.bottom+dz};
}

function setDisplay(mesh, groups, bounds, civil=null) {
  parts=mesh;
  partGroups=groups;
  dimensions=bounds;
  civilDimensions=civil;
  group.replaceChildren(new Option('全部部件',''));
  for (const label of partGroups.keys()) group.add(new Option(label,label));
  group.hidden=partGroups.size<=1;
  changeParts();
}

function drawDimension(a,b,label,offset) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  if (length<18) return;
  const nx=-dy/length, ny=dx/length;
  const x=a[0]+nx*offset, y=a[1]+ny*offset;
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.lineTo(x+dx,y+dy);
  for (const [px,py] of [[x,y],[x+dx,y+dy]]) {
    ctx.moveTo(px-4*nx,py-4*ny);
    ctx.lineTo(px+4*nx,py+4*ny);
  }
  ctx.lineWidth=1.2;
  ctx.strokeStyle='#ffcf72';
  ctx.stroke();
  const side=Math.sign(offset)||1;
  const tx=x+dx/2+nx*9*side, ty=y+dy/2+ny*9*side;
  measureText(label,tx,ty,'#ffdf9a');
}

function measureText(label,x,y,color,align='center') {
  ctx.textAlign=align;
  ctx.textBaseline='middle';
  ctx.font='12px sans-serif';
  const d=devicePixelRatio||1;
  const textWidth=ctx.measureText(label).width;
  const leading=align==='left'?0:textWidth/2;
  const trailing=align==='left'?textWidth:textWidth/2;
  x=Math.max(5+leading,Math.min(x,overlay.width/d-5-trailing));
  ctx.lineWidth=3;
  ctx.strokeStyle='#101923';
  ctx.strokeText(label,x,y);
  ctx.fillStyle=color;
  ctx.fillText(label,x,y);
}

function drawFoundationLevels(project,pixelsPerMm,showHeights) {
  const {min:[x0,y0],max:[x1,y1],z,top,bottom,cylindrical,datum}=civilDimensions;
  const cx=(x0+x1)/2, cy=(y0+y1)/2;
  const center=project([cx,cy,z]);
  if (Math.abs(project([cx,cy,z+1000])[1]-center[1])<3) return;
  const half=cylindrical?(x1-x0)/2*pixelsPerMm:
    Math.max(...[[x0,y0],[x0,y1],[x1,y0],[x1,y1]].map(([x,y])=>Math.abs(project([x,y,z])[0]-center[0])));
  const left=center[0]-half, right=center[0]+half;
  const yAt=level=>project([cx,cy,level])[1];
  ctx.save();
  ctx.lineWidth=1.3;
  ctx.strokeStyle='#82d9e6';
  ctx.setLineDash([7,4]);
  ctx.beginPath();
  ctx.moveTo(left-15,center[1]);
  ctx.lineTo(right+15,center[1]);
  ctx.stroke();
  ctx.restore();
  measureText(datum.label,left-13,center[1]-10,'#a8ecf4','left');
  if (!showHeights) return;
  const high=yAt(top), low=yAt(bottom);
  drawDimension([right,low],[right,high],'本体总高 '+(datum.above+datum.below)+' mm',16);
  if (datum.above && datum.below) {
    drawDimension([left,center[1]],[left,high],'地上 '+datum.above+' mm',-16);
    drawDimension([left,low],[left,center[1]],'地下 '+datum.below+' mm',-16);
  }
  if (datum.blinding) {
    const layerY=yAt(bottom-datum.blinding/2);
    ctx.lineWidth=1.2;
    ctx.strokeStyle='#ffcf72';
    ctx.beginPath();
    ctx.moveTo(left,layerY);
    ctx.lineTo(left-12,layerY+12);
    ctx.lineTo(left-30,layerY+12);
    ctx.stroke();
    measureText('垫层 '+datum.blinding+' mm',left-47,layerY+23,'#ffdf9a');
  }
}

function drawDimensions({width,height,project,viewName,pixelsPerMm,hasModel}) {
  byId('status').textContent=hasModel?rowTag+' · '+viewName+' · 正交':'';
  const scaleBar=byId('scale-bar');
  scaleBar.hidden=!hasModel;
  if (hasModel) updateEquipmentScale(scaleBar,pixelsPerMm);
  const d=devicePixelRatio||1;
  const w=Math.round(width*d), h=Math.round(height*d);
  if (overlay.width!==w || overlay.height!==h) {overlay.width=w;overlay.height=h;}
  ctx.setTransform(d,0,0,d,0,0);
  ctx.clearRect(0,0,width,height);
  if (!hasModel || group.value || !byId('showDim').checked) return;

  if (civilDimensions) drawFoundationLevels(project,pixelsPerMm,!dimensions);
  const measured=dimensions||civilDimensions;
  if (!measured) return;
  const {min:[x0,y0,z0],max:[x1,y1,z1],cylindrical}=measured;
  const size=value=>String(Math.round(value*10)/10)+' mm';
  if (cylindrical) {
    const cx=(x0+x1)/2, cy=(y0+y1)/2;
    const low=project([cx,cy,z0]), high=project([cx,cy,z1]);
    const radius=(x1-x0)/2, r=radius*pixelsPerMm;
    const rimDepth=Math.hypot(project([cx+radius,cy,z0])[1]-low[1],project([cx,cy+radius,z0])[1]-low[1]);
    drawDimension([low[0]-r,low[1]+rimDepth],[low[0]+r,low[1]+rimDepth],(dimensions?'Ø':'本体外廓 Ø')+size(x1-x0),11);
    if (dimensions) drawDimension([low[0]+r,low[1]],[high[0]+r,high[1]],'筒身 '+size(z1-z0),16);
    return;
  }
  const corners=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]];
  const base=corners.map(([x,y])=>project([x,y,z0]));
  const center=project([(x0+x1)/2,(y0+y1)/2,z0]);
  const near=base.reduce((i,p,j)=>p[1]>base[i][1]?j:i,0);
  for (const [bit,label,span] of [[1,'X ',x1-x0],[2,'Y ',y1-y0]]) {
    const a=base[near], b=base[near^bit];
    const side=(a[1]-b[1])*(center[0]-a[0])+(b[0]-a[0])*(center[1]-a[1]);
    const offset=Math.abs(side)<.001 ? (b[0]>=a[0]?12:-12) : (side>0?-12:12);
    drawDimension(a,b,label+size(span),offset);
  }
  if (dimensions) {
    const right=base.reduce((i,p,j)=>p[0]>base[i][0]?j:i,0);
    drawDimension(base[right],project([...corners[right],z1]),'Z '+size(z1-z0),16);
  }
}

for (const [button,panel,css,label] of [
  ['toggle-list','directory','left-closed','目录'],['toggle-detail','details','right-closed','详情']
]) {
  byId(button).onclick=()=>{
    const hidden=byId(panel).hidden=!byId(panel).hidden;
    document.querySelector('.layout').classList.toggle(css,hidden);
    byId(button).setAttribute('aria-expanded',String(!hidden));
    const action=(hidden?'展开':'收起')+label;
    byId(button).setAttribute('aria-label',action);
    byId(button).title=action;
  };
}

try {
  viewer=createEquipmentViewer(byId('scene'),{doubleSided:true,centerProjection:true,onFrame:drawDimensions});
} catch (error) {
  console.error(error);
}
byId('iso').onclick=()=>{viewer?.view(-Math.PI/4,.36,'东南轴测');viewer?.fit();};
byId('top').onclick=()=>viewer?.view(-Math.PI/2,Math.PI/2,'北向俯视');
byId('front').onclick=()=>viewer?.view(-Math.PI/2,0,'南侧正立');
byId('fit').onclick=()=>viewer?.fit();
byId('showDim').onchange=()=>viewer?.draw();
group.onchange=changeParts;
search.oninput=state.onchange=renderList;
for (const status of new Set(rows.map(row=>row.状态).filter(Boolean))) state.add(new Option(status,status));
byId('library-count').textContent=rows.length+' 组';
sources();
select(rowTag);

