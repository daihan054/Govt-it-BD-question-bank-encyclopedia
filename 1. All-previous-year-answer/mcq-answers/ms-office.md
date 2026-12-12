<!-- TOC START -->
**Table of Contents** — 5 subtopics · 25 questions

- [MS Excel (12)](#ms-excel-12)
- [MS Word (5)](#ms-word-5)
- [MS Office & Shortcuts (3)](#ms-office--shortcuts-3)
  - [English Language & Literature (2)](#english-language--literature-2)
  - [General Computer & OS Knowledge (1)](#general-computer--os-knowledge-1)
- [MS PowerPoint (3)](#ms-powerpoint-3)
- [MS Access (2)](#ms-access-2)

<!-- TOC END -->

---

## MS Excel (12)

1. **In Microsoft Excel, every formula must begin with which of the following symbols?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) #  
   (b) @  
   (c) +  
   (d) =

   answer: d — =  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) =.** In Excel, every formula starts with the equal sign (`=`). The `=` tells Excel: "do not store this as plain text, calculate it."

   A *formula* is an instruction that works out a value, for example `=A1+B1` adds the numbers in cells A1 and B1. If you type `A1+B1` without the `=`, Excel just shows those characters as text. After the `=` you can write numbers (constants), cell references (like `B2`), operators (`+ - * / ^`) and functions (like `SUM`). The cell shows the result, and the formula bar shows the formula itself.

   - **(a) #** — Excel uses `#` at the start of error values such as `#VALUE!`, `#DIV/0!`, `#REF!` and `#N/A`. It does not start a formula.
   - **(b) @** — In modern Excel `@` is the implicit-intersection operator inside a formula. It is not the starting symbol.
   - **(c) +** — Older spreadsheets (Lotus 1-2-3) let you start with `+`, and Excel still accepts it for compatibility and turns it into `=+`. But the official rule is that formulas begin with `=`.

   **Remember for the exam**
   - Every formula and function starts with `=` : `=SUM(A1:A5)`, `=AVERAGE(B1:B10)`.
   - Order of operators: `( )` → `^` → `* /` → `+ -` (left to right for equal priority).
   - `&` joins text: `="Dhaka"&" City"`.
   - Relative reference `A1`, absolute `$A$1`, mixed `$A1` or `A$1`; F4 cycles through them.
   - Common errors: `#DIV/0!` (divide by zero), `#NAME?` (unknown name), `#REF!` (bad reference), `#VALUE!` (wrong data type), `#####` (column too narrow).

   </blockquote>
   </details>

2. **একটি অফিসের কর্মচারীর ১০০০ টাকার কম সেলারে বের করার এবং ১০% কমিশন যুক্ত করার এক্সেল syntax লিখুন। HTML এর কোন tag ব্যবহার করে স্ক্রলিং text করা হয়।** *[Petrobangla Sub-Assistant Engineer 07.06.2024 compact it 475 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Excel — `=IF(A2<1000, A2*1.1, A2)` (or `=IF(A2<1000, A2*10%, 0)` for the commission alone); HTML — the `<marquee>` tag makes scrolling text.**

   The question has two parts: (1) write the Excel syntax to find employees whose salary is below 1000 taka and add a 10% commission; (2) name the HTML tag that makes scrolling text.

   **Part 1: Excel IF function**

   The `IF` function checks a condition and returns one value when it is TRUE and another when it is FALSE. Its syntax is:

   ```text
   IF(logical_test, value_if_true, [value_if_false])
   ```

   Suppose the salaries are in column A, starting at A2.

   ```text
   =IF(A2<1000, A2*1.1, A2)
   ```

   - `A2<1000` is the test: is the salary below 1000?
   - If yes, `A2*1.1` returns salary + 10% (for 900 → 990).
   - If no, it returns the salary unchanged.

   To show only the commission in its own column, use `=IF(A2<1000, A2*10%, 0)`. Drag the formula down to fill every row.

   **Part 2: HTML scrolling text**

   ```html
   <marquee direction="left" scrollamount="5">Welcome to our office</marquee>
   ```

   The `<marquee>` tag moves text or images across the page. Attributes such as `direction` (left, right, up, down), `loop` and `scrollamount` (speed) control the movement. It was never part of the HTML standard and is **deprecated in HTML5**, so modern pages use CSS animations instead. For an exam answer, `<marquee>` is still the expected tag.

   **Remember for the exam**

   - Excel functions start with `=`. `IF` takes 3 arguments: test, value-if-true, value-if-false.
   - Nested IF: `=IF(A2<1000, A2*1.1, IF(A2<2000, A2*1.05, A2))`.
   - `COUNTIF(A2:A100,"<1000")` counts how many salaries are below 1000; `SUMIF` adds them.
   - `<marquee>` = scrolling, `<blink>` = blinking (both obsolete).

   </blockquote>
   </details>

3. **Which is the correct Addition formula in MS Excel?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) sum(C9:C12)  
   (b) = sum(C9:C12)  
   (c) sum=(C9:C12)  
   (d) sum(C9+C12)

   answer: b — = sum(C9:C12)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) = sum(C9:C12).** It starts with `=`, so Excel treats it as a formula, and `SUM(C9:C12)` adds every cell from C9 to C12.

   `SUM` is a built-in *function* — a ready-made formula. Its argument here is a *range*. A range is written as `first-cell:last-cell`, and the colon means "everything from here to there". So `C9:C12` means C9, C10, C11 and C12. Function names are not case-sensitive, so `=sum(...)` and `=SUM(...)` both work; Excel changes it to capitals for you.

   - **(a) sum(C9:C12)** — no `=` at the start, so Excel stores it as plain text.
   - **(c) sum=(C9:C12)** — the `=` is in the wrong place; this is also just text.
   - **(d) sum(C9+C12)** — no `=`, and `C9+C12` adds only two cells, not the whole range.

   **Remember for the exam**
   - `=SUM(C9:C12)` adds a range; `=SUM(C9,C12)` adds only those two cells.
   - AutoSum shortcut: **Alt + =**.
   - Other common functions: `AVERAGE`, `MAX`, `MIN`, `COUNT` (counts numbers), `COUNTA` (counts non-empty cells), `IF`, `VLOOKUP`.
   - Colon `:` = range operator; comma `,` = union (list of separate cells).

   </blockquote>
   </details>

4. **Multiple calculation can be made in a single formula using.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) Standard Formula  
   b) Array Formula  
   c) Complex Formula  
   d) Smart Formula

   answer: b — Array Formula  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Array Formula.** An array formula can do several calculations inside one formula and give back one result or many results.

   An *array* is simply a group of values, such as a row or a column of cells. A normal formula works on one value at a time. An array formula works on the whole group at once. Example: `=SUM(B2:B6*C2:C6)` first multiplies each quantity by its price (five multiplications) and then adds all five answers — all in a single cell. In older Excel you finish an array formula with **Ctrl + Shift + Enter**, and Excel shows it inside curly braces `{ }`. In Microsoft 365 you just press Enter, and results that need many cells "spill" into the cells next to it.

   - **a) Standard Formula** — a normal formula; it is not a special term for doing many calculations at once.
   - **c) Complex Formula** — just a loose description, not an Excel feature.
   - **d) Smart Formula** — no such feature in Excel.

   **Remember for the exam**
   - Enter an array formula (older Excel): **Ctrl + Shift + Enter** → braces `{ }` appear automatically. Do not type the braces yourself.
   - Two kinds: *single-cell* (many calculations, one result) and *multi-cell* (many results).
   - Microsoft 365 *dynamic arrays* spill results; `#SPILL!` error means the spill area is blocked.
   - Dynamic-array functions: `SORT`, `FILTER`, `UNIQUE`, `SEQUENCE`.

   </blockquote>
   </details>

5. **Which area in an excel window allow entering values and formulas?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) Title bar  
   b) Menu bar  
   c) Formula bar  
   d) Standard tool bar

   answer: c — Formula bar  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Formula bar.** The formula bar is the long box just above the column letters. You type or edit a value or formula there, and it goes into the *active cell* (the cell that is selected now).

   When you click a cell, the formula bar shows what is really stored in it. If the cell holds a formula, the cell shows the result but the formula bar shows the formula, for example `=A1*2`. You can click in the formula bar to edit, or double-click the cell, or press F2. To its left is the *Name Box*, which shows the address of the active cell (like `B4`). The small buttons ✓ (Enter) and ✗ (Cancel) and *fx* (Insert Function) sit between them.

   - **a) Title bar** — the top strip showing the file name and program name.
   - **b) Menu bar** — holds menus/tabs (File, Home, Insert ...); you pick commands there, you do not type cell data.
   - **d) Standard toolbar** — buttons for common commands (New, Open, Save, Print) in older versions.

   **Remember for the exam**
   - Name Box = shows the active cell address; you can type an address there to jump to it.
   - Formula bar can be hidden or shown from **View → Formula Bar**.
   - **F2** = edit the active cell; **Esc** = cancel the edit; **Enter** = confirm.
   - **Ctrl + `** (grave accent) shows formulas instead of results in all cells.

   </blockquote>
   </details>

6. **In a spreadsheet, ________ can help you make sense of a worksheet contents.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   A) value  
   B) Labels  
   C) formula  
   D) macros

   answer: B — Labels  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Labels.** Labels are the text entries — titles, column headings and row headings — that tell the reader what the numbers in a worksheet mean.

   A worksheet cell can hold three main kinds of entries. A *label* is text, such as "Name", "January" or "Total Sales". A *value* is a number or a date that can be used in calculations. A *formula* calculates a new value. Without labels a sheet is only a grid of numbers; with a heading like "Salary" on top of a column, anyone can understand it. Excel does not use labels in calculations, and by default it left-aligns text and right-aligns numbers.

   - **A) value** — the numbers themselves; they need labels to be understood.
   - **C) formula** — calculates results; it does not explain the content.
   - **D) macros** — recorded series of commands (in VBA) that automate tasks; nothing to do with explaining data.

   **Remember for the exam**
   - Cell entry types: **label** (text), **value** (number/date), **formula** (starts with `=`).
   - Text is left-aligned, numbers are right-aligned by default.
   - To store a number as text, start it with an apostrophe: `'0171...`.
   - A *macro* automates repeated work; Excel macros are written in VBA and saved in `.xlsm` files.

   </blockquote>
   </details>

7. **পরিসংখ্যানের বিভিন্ন পরিমাপ নির্ণয়ের জন্য নিচের কোনটি ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 198 (ET: IBA)]*  
   A. MS Word  
   B. MS Access  
   C. MS Excel  
   D. MS Power Point

   answer: C — MS Excel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. MS Excel.** The question asks which program is used to work out different statistical measures. Excel is a spreadsheet program with many built-in statistical functions.

   Statistics needs calculation on a list of numbers — mean, median, mode, standard deviation and so on. Excel is made for exactly this. You put the data in a column and use a *function* (a ready-made formula). For example, `=AVERAGE(A1:A20)` gives the mean and `=STDEV.S(A1:A20)` gives the sample standard deviation. Excel can also draw charts and has an *Analysis ToolPak* add-in for regression, histograms and descriptive statistics.

   - **A. MS Word** — a word processor for writing documents, not for statistical calculation.
   - **B. MS Access** — a database program for storing and querying records. It has a few totals (Sum, Avg, Count) but it is not the tool for statistics.
   - **D. MS PowerPoint** — makes presentation slides.

   **Remember for the exam**

   | Measure | Excel function |
   |---|---|
   | Mean | `AVERAGE` |
   | Median | `MEDIAN` |
   | Mode | `MODE` |
   | Standard deviation | `STDEV.S` / `STDEV.P` |
   | Variance | `VAR.S` / `VAR.P` |
   | Largest / smallest | `MAX` / `MIN` |
   | Correlation | `CORREL` |

   </blockquote>
   </details>

8. **কপি ফরমেট করার শর্টকাট কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Clt+C  
   B. Shift+C  
   C. Clt+Shift+C  
   D. Alt + Shift +C

   answer: C — Clt+Shift+C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. Ctrl+Shift+C** (printed as "Clt+Shift+C"). The question asks for the shortcut to copy formatting. In Microsoft Word and PowerPoint, **Ctrl + Shift + C** copies only the formatting, and **Ctrl + Shift + V** pastes that formatting onto other text.

   *Formatting* means how text looks — font, size, colour, bold, italic and so on — not the text itself. Copying the format lets you make new text look exactly like old text without setting each option again. This is the keyboard version of the **Format Painter** button (the paintbrush on the Home tab). Note: the options spell "Ctrl" as "Clt"; that is a typing mistake in the question. In Excel, formatting is usually copied with the Format Painter button.

   - **A. Ctrl+C** — copies the content (text, cells), not only the format.
   - **B. Shift+C** — just types a capital "C".
   - **D. Alt+Shift+C** — not the copy-format shortcut.

   **Remember for the exam**
   - **Ctrl + C / X / V** = copy / cut / paste.
   - **Ctrl + Shift + C / V** = copy / paste formatting (Word, PowerPoint).
   - **Format Painter**: single-click = use once; double-click = keep applying until you press Esc.
   - **Ctrl + Space** (Word) = remove character formatting.
   - **Ctrl + Alt + V** = Paste Special.

   </blockquote>
   </details>

9. **Which of the following is spreadsheet software?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) Adobe Acrobat  
   B) MS Excel  
   C) Fax Pro  
   D) Power Point

   answer: B — MS Excel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) MS Excel.** Microsoft Excel is spreadsheet software — a program that arranges data in rows and columns of cells and calculates with it.

   A *spreadsheet* is an electronic grid. Each box is a *cell*, named by its column letter and row number (like `C5`). Cells can hold numbers, text and formulas, and when a number changes, every formula that uses it updates on its own. This makes spreadsheets ideal for budgets, accounts, marks sheets and charts.

   - **A) Adobe Acrobat** — creates, views and edits PDF files.
   - **C) Fax Pro** — fax software for sending and receiving faxes.
   - **D) PowerPoint** — presentation software for slides.

   **Remember for the exam**

   | Type | Examples |
   |---|---|
   | Spreadsheet | MS Excel, Google Sheets, LibreOffice Calc, Lotus 1-2-3, VisiCalc (first spreadsheet) |
   | Word processor | MS Word, Google Docs, LibreOffice Writer, WordPerfect |
   | Presentation | PowerPoint, Google Slides, LibreOffice Impress, Keynote |
   | Database | MS Access, Oracle, MySQL, LibreOffice Base |

   - Excel file extensions: `.xlsx` (2007+), `.xls` (old), `.xlsm` (with macros).

   </blockquote>
   </details>

10. **What is entered by the function = today()?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. The date value for the day according to system clock  
   b. The time value according to system clock  
   c. Today's date as text format  
   d. All of the above

   answer: a — The date value for the day according to system clock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. The date value for the day according to system clock.** `=TODAY()` returns today's date, read from the computer's clock, as a date *serial number* that Excel shows in date format.

   Excel stores every date as a number. 1 January 1900 is serial number 1, and each day after adds 1. So a date is really a number, and you can do maths with it — for example `=TODAY()-A2` gives the number of days since the date in A2. `TODAY` takes no arguments (the brackets stay empty). It is *volatile*: it recalculates each time the workbook opens or recalculates, so the date is always current.

   - **b. The time value** — `TODAY()` gives only the date. For date and time together use `NOW()`.
   - **c. Today's date as text** — the result is a real date value (a number), not text. To get text you would wrap it in `TEXT()`.
   - **d. All of the above** — wrong because (b) and (c) are wrong.

   **Remember for the exam**
   - `=TODAY()` → current date; `=NOW()` → current date **and** time.
   - Static (non-changing) date: **Ctrl + ;** ; static time: **Ctrl + Shift + ;**.
   - Date serial 1 = 1-Jan-1900 (Windows Excel).
   - Other date functions: `DAY`, `MONTH`, `YEAR`, `DATEDIF`, `NETWORKDAYS`.

   </blockquote>
   </details>

11. **What happens when you press Ctrl+X after selecting some cells in Excel?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. The cell content of selected cells disappears from cell and stored in clipboard  
   b. The cells selected are marked for cutting  
   c. The selected cells are deleted and shifted left  
   d. The selected cells are deleted and shifted up

   answer: b — The cells selected are marked for cutting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. The cells selected are marked for cutting.** In Excel, Ctrl+X does not remove anything yet. It draws a moving dotted border (called "marching ants") round the cells and marks them to be moved.

   The data actually moves only when you paste (Ctrl+V or Enter) at a new place. At that moment the old cells become empty. If you press **Esc** before pasting, the moving border goes away and nothing changes. This is different from Word, where cut text disappears immediately and goes to the clipboard. In Excel, cut data can be pasted only once.

   - **a.** Contents do not disappear at once in Excel; that is how Word behaves.
   - **c. Deleted and shifted left** — that is the *Delete Cells* command (Ctrl + −), with "Shift cells left".
   - **d. Deleted and shifted up** — also the *Delete Cells* command, with "Shift cells up".

   **Remember for the exam**
   - **Ctrl + X** = cut, **Ctrl + C** = copy, **Ctrl + V** = paste, **Esc** = cancel the marching-ants border.
   - **Ctrl + −** = delete cells/rows/columns; **Ctrl + Shift + +** = insert.
   - **Delete** key clears contents only (cell stays).
   - **Ctrl + Alt + V** = Paste Special (values, formats, transpose ...).

   </blockquote>
   </details>

12. **What program do you use to create a spreadsheet?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. Word  
   b. Excel  
   c. Access  
   d. PowerPoint

   answer: b — Excel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Excel.** Microsoft Excel is the Office program used to create spreadsheets.

   An Excel file is called a *workbook*. Each workbook has one or more *worksheets* (sheets), and each sheet is a grid of rows (numbered 1, 2, 3 ...) and columns (lettered A, B, C ...). The meeting point of a row and a column is a *cell*. You type numbers, text and formulas into cells, and Excel calculates and makes charts from them.

   - **a. Word** — word processor for letters and documents.
   - **c. Access** — database program for tables, queries, forms and reports.
   - **d. PowerPoint** — presentation program for slides.

   **Remember for the exam**
   - Workbook = the file; worksheet = one sheet (tab) inside it.
   - Excel 2007+ sheet size: **1,048,576 rows × 16,384 columns** (last column **XFD**).
   - Cell address = column letter + row number, e.g. `B7`.
   - Default file extension: `.xlsx`.

   </blockquote>
   </details>

## MS Word (5)

1. **What is the range of Font Size available in Font Size drop down toolbar?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   A. From 10 to Large 70  
   B. From 8 to Large 72  
   C. From 5 to Large 75  
   D. From 10 to Large 100

   answer: B — From 8 to Large 72  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. From 8 to Large 72.** The Font Size drop-down list in MS Word shows ready-made sizes starting at 8 points and ending at 72 points.

   Font size is measured in *points*; one point is 1/72 of an inch, so 72 pt is about one inch tall. The list shows common sizes: 8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48 and 72. The list is only a shortcut. You can click in the box and type any other size (for example 100 or 10.5) and press Enter.

   - **A. 10 to 70** — the list starts lower (8) and ends at 72, not 70.
   - **C. 5 to 75** — neither end matches the list.
   - **D. 10 to 100** — 100 is not in the list; you must type it.

   **Remember for the exam**
   - Default font in Word 2007–2021: **Calibri 11**; newer Microsoft 365: **Aptos**; Word 2003: Times New Roman 12.
   - **Ctrl + Shift + >** = increase font size; **Ctrl + Shift + <** = decrease.
   - **Ctrl + ]** / **Ctrl + [** = increase / decrease by 1 point.
   - **Ctrl + Shift + P** = jump to the font size box.

   </blockquote>
   </details>

2. **By default, Footers are printed on:** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   A. First Page  
   B. Last Page  
   C. All Pages  
   D. Even Pages

   answer: C — All Pages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. All Pages.** By default, the footer you create in Word is printed at the bottom of every page of the document (more exactly, every page of that section).

   A *footer* is the area in the bottom margin; a *header* is the area in the top margin. Text you put there — page number, file name, date, company name — repeats automatically on each page, so you type it only once. You can change this default with options on the Header & Footer tab: **Different First Page** (no or different footer on page 1) and **Different Odd & Even Pages** (for books). With *section breaks* you can also give different parts of a document different footers.

   - **A. First Page** — only if you choose special settings; not the default.
   - **B. Last Page** — Word has no default to print a footer only on the last page.
   - **D. Even Pages** — only when "Different Odd & Even Pages" is turned on.

   **Remember for the exam**
   - Header = top margin; footer = bottom margin; both repeat on all pages by default.
   - Insert → Header / Footer / Page Number.
   - Double-click the top or bottom margin to edit the header/footer.
   - *Footnote* is different: it appears at the bottom of one page and explains a specific word (Ctrl + Alt + F); *endnote* goes at the end of the document.

   </blockquote>
   </details>

3. **The feature in MS word automatically connects correct spelling, typing, capitalization on grammar errors ---** *[BREB Assistant General Manager (IT) 2016 compact it 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   A) Auto fix  
   B) Auto spell  
   C) Auto mark  
   D) Auto correct

   answer: D — Auto correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Auto correct.** AutoCorrect in MS Word fixes common typing mistakes, misspellings and capitalization errors automatically, while you type.

   AutoCorrect keeps two lists: what you typed wrongly and what it should be. When you type a word on the first list and press Space, Word swaps it for the correct one — for example "teh" becomes "the". It also capitalizes the first letter of a sentence, fixes "TWo INitial CApitals", corrects accidental Caps Lock use, and turns `(c)` into ©. You can add your own entries in **File → Options → Proofing → AutoCorrect Options**. (The word "connects" in the question is a typing mistake for "corrects".)

   - **A) Auto fix** — no Word feature has this name.
   - **B) Auto spell** — not a Word feature name; spell checking is done by the Spelling & Grammar tool.
   - **C) Auto mark** — not a correction feature (Word has "Mark Entry" for indexes, which is different).

   **Remember for the exam**
   - **AutoCorrect** = fixes mistakes as you type.
   - **Spelling & Grammar** check = **F7**; red wavy line = spelling, blue/green line = grammar.
   - **AutoText / Quick Parts** = insert saved blocks of text.
   - **AutoFormat As You Type** = turns `1.` into a numbered list, `--` into a dash, etc.
   - **Shift + F7** = Thesaurus.

   </blockquote>
   </details>

4. **Where can you find the horizontal split bar on MS Word screen?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. On the left of horizontal scroll bar  
   b. On the right of horizontal scroll bar  
   c. On the top of vertical scroll bar  
   d. On the bottom of vertical scroll bar

   answer: c — On the top of vertical scroll bar  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. On the top of vertical scroll bar.** In MS Word (classic versions), the split bar — a thin box — sits just above the up arrow of the vertical scroll bar.

   When you drag this split bar down, Word divides the document window into two *panes* (parts) placed one above the other. Each pane scrolls on its own, so you can see page 1 and page 30 of the same document at the same time. This is useful when you copy text between far-apart places in a long document. Double-click the split bar or drag it back to the top to remove the split. Newer Word versions also offer the **View → Split** button, which does the same job.

   - **a. Left of horizontal scroll bar** — this area holds the view buttons in old Word, not the split bar.
   - **b. Right of horizontal scroll bar** — not where the split bar is.
   - **d. Bottom of vertical scroll bar** — holds the Previous/Next page and Browse Object buttons in old Word.

   **Remember for the exam**
   - Split one document into two panes: drag the split bar or **View → Split** (shortcut **Alt + Ctrl + S** in Word).
   - Maximum two panes in one Word window.
   - **View → New Window** opens a second window of the same document; **View Side by Side** compares two documents.

   </blockquote>
   </details>

5. **You cannot close MS Word application by ________.** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. Choosing File Menu and then exit Sub Menu  
   b. From File Menu choose close Sub Menu  
   c. Click X button on title bar  
   d. Press Alt+F4

   answer: b — From File Menu choose close Sub Menu  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. From File Menu choose close Sub Menu.** File → Close closes only the current document. Word itself stays open, so this does not close the Word application.

   There is a difference between closing a *document* and closing the *application*. Close (shortcut **Ctrl + W** or **Ctrl + F4**) shuts the open file but leaves the Word window running so you can open or create another file. Exit, the X button on the title bar and Alt + F4 close the program window. (In newer Word, if only one document is open, clicking X closes both the document and Word.)

   - **a. File → Exit** — closes the Word application.
   - **c. X button on title bar** — closes the Word window/application.
   - **d. Alt + F4** — Windows shortcut that closes the active program window.

   **Remember for the exam**
   - **Ctrl + W / Ctrl + F4** = close document.
   - **Alt + F4** = close application window.
   - **Ctrl + N** = new, **Ctrl + O** = open, **Ctrl + S** = save, **F12** = Save As, **Ctrl + P** = print.
   - If the file has unsaved changes, Word asks to save before closing.

   </blockquote>
   </details>

## MS Office & Shortcuts (3)

### English Language & Literature (2)

1. **Find the correctly spelt word** *[Titas Gas Sub-Assistant Engineer 24.05.2024 compact it 447 (ET: BUET)]*  
   a) aggrandize  
   b) aggrandiize  
   c) aggrandice  
   d) aggrandise

   answer: a — aggrandize  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) aggrandize.** "Aggrandize" (double *g*, single *d*, ending *-ize*) is the standard dictionary spelling. It means to make something greater in power, wealth, rank or importance, or to make it seem greater than it is.

   The word breaks into *ag-gran-dize*, from the same root as "grand". Note that dictionaries also accept **aggrandise** (option d) as the British spelling, so strictly two options are correct. When an exam gives both, choose the *-ize* form, because it is the main entry in Merriam-Webster and Oxford and is used in American and Oxford spelling.

   - **b) aggrandiize** — double *i* is wrong.
   - **c) aggrandice** — "-ice" ending is wrong.
   - **d) aggrandise** — an accepted British variant, but not the main form the question expects.

   **Remember for the exam**
   - Noun: **aggrandizement** (self-aggrandizement = making yourself look more important).
   - Similar double-letter words often misspelt: **accommodate, embarrass, occurrence, committee, millennium, harass** (one *r*, two *s*).
   - -ize/-ise pairs: organize/organise, realize/realise, recognize/recognise. But some words are **-ise only**: advise, advertise, compromise, exercise, supervise, surprise.

   </blockquote>
   </details>

2. **The most famous romantic poet of English literature is-** *[Combined Bank Senior Officer (ICT) 17.05.2024 compact it 406 (ET: ANZA)]*  
   a. John Dryden  
   b. Alexander Pope  
   c. William Wordsworth  
   d. T.S Eliot

   answer: c — William Wordsworth  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. William Wordsworth.** Wordsworth is the most famous English Romantic poet. With Samuel Taylor Coleridge he published *Lyrical Ballads* (1798), the book that started the Romantic Movement in English literature.

   The *Romantic period* (about 1798–1832) valued feeling, imagination, nature and the life of common people. Wordsworth defined poetry as "the spontaneous overflow of powerful feelings" and wanted it written in the everyday language of ordinary people. He was made Poet Laureate in 1843. His famous works include *The Prelude*, *Tintern Abbey*, *I Wandered Lonely as a Cloud (Daffodils)* and *The Solitary Reaper*. He is called a "poet of nature".

   - **a. John Dryden** — Restoration-age poet and critic (17th century); a neoclassical writer, not Romantic.
   - **b. Alexander Pope** — Neoclassical (Augustan) poet of the 18th century (*The Rape of the Lock*).
   - **d. T.S. Eliot** — 20th-century Modernist poet (*The Waste Land*).

   **Remember for the exam**
   - First-generation Romantics: **Wordsworth, Coleridge, William Blake**.
   - Second-generation Romantics: **Byron, Shelley, Keats**.
   - Coleridge: *The Rime of the Ancient Mariner*, *Kubla Khan*.
   - Keats: *Ode to a Nightingale*; Shelley: *Ode to the West Wind*; Byron: *Don Juan*.
   - Father of English poetry: Geoffrey Chaucer.

   </blockquote>
   </details>

### General Computer & OS Knowledge (1)

1. **Which of the following is an example of system software? [ নিচের কোনটি সিস্টেম সফটওয়্যারের উদাহরণ? ]** *[Combined Bank Assistant Programmer 15.02.2024 bitbox it book 349 (ET: ANZA)]*  
   (a) MS Word  
   (b) Google Chrome  
   (c) Operating System  
   (d) Photoshop

   answer: c — Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Operating System.** An operating system is system software: it manages the computer's hardware and gives a platform on which all other programs run.

   Software has two main groups. *System software* runs and controls the computer itself — it talks to the hardware (CPU, memory, disk, printer) and gives services to other programs. *Application software* is used by people to do a particular task, like writing, browsing or editing photos. Application software cannot run without system software, because it needs the operating system to reach the hardware. Examples of operating systems are Windows, Linux, macOS and Android.

   - **(a) MS Word** — application software (word processor).
   - **(b) Google Chrome** — application software (web browser).
   - **(d) Photoshop** — application software (image editor).

   **Remember for the exam**

   | System software | Application software |
   |---|---|
   | Operating system (Windows, Linux, Android) | Word processor (MS Word) |
   | Device drivers | Spreadsheet (Excel) |
   | Utility programs (antivirus, disk defragmenter, WinRAR) | Web browser (Chrome) |
   | Language translators (compiler, interpreter, assembler) | Media player (VLC) |
   | BIOS / firmware, loader, linker | Graphics (Photoshop) |

   - System software runs in the background; application software is what the user works with directly.

   </blockquote>
   </details>

## MS PowerPoint (3)

1. **Which file format can be added to a PowerPoint show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) .jpg  
   b) .gif  
   c) .wav  
   d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) All of the above.** PowerPoint lets you insert `.jpg` and `.gif` pictures and `.wav` sound files into a slide, so all three formats can be added to a show.

   A slide can hold text, pictures, sound, video and charts. Pictures go in with **Insert → Pictures**, and sound with **Insert → Audio**. `.jpg` (JPEG) is a compressed image format that is best for photos. `.gif` is an image format with up to 256 colours that can also be animated. `.wav` is an uncompressed audio format from Microsoft, and PowerPoint lists it among its supported audio types along with `.mp3` and `.aac`.

   - **a) .jpg** — correct, but not the only one.
   - **b) .gif** — correct, but not the only one.
   - **c) .wav** — correct, but not the only one.

   **Remember for the exam**
   - PowerPoint file: `.pptx` (2007+), `.ppt` (old), `.ppsx` (opens directly as a slide show), `.potx` (template).
   - Recommended video: `.mp4` (H.264 + AAC audio); audio: `.m4a`/`.mp3`/`.wav`.
   - Images: `.jpg`, `.png` (supports transparency), `.gif` (animation), `.bmp`, `.svg`.
   - A presentation can be saved as a video (`.mp4`) or as PDF.

   </blockquote>
   </details>

2. **Which shortcut key on the keyboard can be used to view slide show?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) F1  
   b) F7  
   c) F5  
   d) F12

   answer: c — F5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) F5.** In PowerPoint, pressing **F5** starts the slide show from the first slide.

   *Slide Show view* fills the whole screen with the current slide, the way the audience sees it. F5 starts from the beginning, while **Shift + F5** starts from the slide you are on now. During the show you move with Enter, Space, N or the right arrow (next) and Backspace, P or the left arrow (previous), and you stop it with **Esc**.

   - **a) F1** — opens Help in Office programs.
   - **b) F7** — runs the Spelling check.
   - **d) F12** — opens the Save As dialog.

   **Remember for the exam**
   - **F5** = slide show from the beginning; **Shift + F5** = from the current slide; **Alt + F5** = Presenter View.
   - **B** or **.** = black screen; **W** or **,** = white screen.
   - **Esc** = end the slide show.
   - Type a slide number then **Enter** = jump to that slide.
   - **Ctrl + M** = new slide; **Ctrl + D** = duplicate slide.

   </blockquote>
   </details>

3. **What is term used when you press and hold the left mouse key and move the mouse round the slide?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. Highlighting  
   b. Dragging  
   c. Selecting  
   d. Moving

   answer: b — Dragging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Dragging.** Pressing and holding the left mouse button while moving the mouse is called *dragging*.

   Dragging is a basic mouse action. You use it to move an object (drag a picture to a new place on a slide), to draw a shape, to resize something by its handles, and to select an area. When you let go of the button at the target place, it is called *dropping* — so the full action is often named *drag and drop*.

   - **a. Highlighting** — showing selected text with colour; it is a result, not the name of the mouse action.
   - **c. Selecting** — choosing an object; you can select with a single click, so it is not the same as holding and moving.
   - **d. Moving** — a general word; just moving the mouse without holding a button is called *pointing* or *hovering*.

   **Remember for the exam**

   | Mouse action | Meaning |
   |---|---|
   | Click | press and release the left button once |
   | Double-click | two quick left clicks (open a file, select a word in Word) |
   | Triple-click | select a whole paragraph in Word |
   | Right-click | open the shortcut (context) menu |
   | Drag and drop | hold, move, release |
   | Hover / point | rest the pointer on an item without clicking |

   </blockquote>
   </details>

## MS Access (2)

1. **What kind of data is a name?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) Logical  
   (b) Number  
   (c) Text  
   (d) Currency

   answer: c — Text  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Text.** A name such as "Rahim Uddin" is made of letters, so it is stored as **Text** data (called *Short Text* in Access).

   A *data type* tells the database what kind of value a field can hold and what you can do with it. Names, addresses, and also phone numbers or postal codes (numbers you never calculate with) are stored as Text. Some books mark option (a) here, but that is wrong: a Logical field can hold only two values.

   - **(a) Logical** — holds only True/False (Yes/No); a name is not true or false.
   - **(b) Number** — for numeric values used in calculations, like age or quantity.
   - **(d) Currency** — for money amounts, like price or salary.

   **Remember for the exam**

   | Access data type | Holds |
   |---|---|
   | Short Text | up to 255 characters (names, addresses, phone numbers) |
   | Long Text (Memo) | long text, notes, descriptions |
   | Number | numbers for calculation |
   | Currency | money values |
   | Date/Time | dates and times |
   | Yes/No | only two values (True/False) |
   | AutoNumber | automatic unique number, often the primary key |
   | OLE Object / Attachment | pictures and files |
   | Hyperlink | web or file links |

   </blockquote>
   </details>

2. **Which of the following is not a type of Microsoft Access Database object?** *[Bangladesh Bank Assistant Programmer 2011 compact it 274 (ET: N/A)]*  
   a. Table  
   b. Form  
   c. Worksheets  
   d. Modules

   answer: c — Worksheets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Worksheets.** A worksheet is part of Microsoft Excel, not an Access database object.

   Access organizes a database with six main kinds of *objects* (the building blocks you see in the Navigation Pane). **Tables** store the data in rows (records) and columns (fields). **Queries** pull out, filter or change data. **Forms** let users view and enter data on screen. **Reports** present data in a printable layout. **Macros** automate tasks by choosing from a list of actions. **Modules** hold VBA program code. All of these are saved together in one database file.

   - **a. Table** — an Access object; the place where data is actually stored.
   - **b. Form** — an Access object for entering and viewing data.
   - **d. Modules** — an Access object holding VBA code.

   **Remember for the exam**
   - Six Access objects: **Table, Query, Form, Report, Macro, Module** (old versions also had *Pages*).
   - Table → stores data; Query → asks questions; Form → input screen; Report → printed output.
   - Access file extension: `.accdb` (2007+), `.mdb` (old).
   - Worksheet / workbook belong to **Excel**; slide belongs to **PowerPoint**; document belongs to **Word**.

   </blockquote>
   </details>
