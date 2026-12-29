# 1. Value Delivered

Your repository can now produce the numbers 1 through 10 on demand from Python: a self-contained component your own Python code imports from the repository root and calls in one line, running on any Python 3 interpreter with nothing to install, nothing to configure and no change to the Node.js service you already run. Delivering it took five engineer-hours of work — 0.6 of a working day for one engineer — which is what an engineer working with an AI coding assistant would have needed to start each step of it, steer it and check what came back. Your engineer was free for other work while it was built: you approved the plan beforehand, you review the finished change afterwards, and the hours in between were not theirs to spend.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 172px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>5</b>engineer-hours"] ~~~ tile1["<b>$500</b>cost avoided"] ~~~ tile2["<b>2 hours</b>Blitzy run time"]
```

**Who the work holds, and for how long.** One block is one engineer for one calendar day.

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "gantt": {"displayMode": "compact", "useWidth": 600, "barHeight": 16, "barGap": 0, "topPadding": 28, "leftPadding": 184, "rightPadding": 28, "gridLineStartPadding": 4, "fontSize": 15, "sectionFontSize": 15, "topAxis": true}, "themeVariables": {"taskBkgColor": "#2D1C77", "activeTaskBkgColor": "#5B39F3", "taskTextOutsideColor": "#333333", "taskTextDarkColor": "#333333", "sectionBkgColor": "#FFFFFF", "altSectionBkgColor": "#FFFFFF", "sectionBkgColor2": "#FFFFFF", "titleColor": "#333333", "textColor": "#666666"}, "themeCSS": ".task { stroke: #FFFFFF; stroke-width: 2px; rx: 3px } .active0 { stroke-width: 0 } .taskText, .taskTextOutsideRight, .taskTextOutsideLeft, .grid .tick, .grid ~ .grid .domain { display: none } .grid .domain { display: block; stroke: #FFFFFF; stroke-width: 3000px } .grid ~ .grid .tick { display: block } .grid .tick line { stroke: #E4DEFD } .grid .tick text { font-size: 12px; transform: translateY(-5px) } .activeText0 { display: block } .activeText0:not(.taskTextOutsideRight) { fill: #FFFFFF !important } .sectionTitle0 { transform: translateX(-10px) } .task1 { transform: translateY(8px) } .task2 { transform: translateY(16px) } .task3 { transform: translateY(24px) } .sectionTitle1 { transform: translate(-10px, 8px) } .sectionTitle2 { transform: translate(-10px, 16px) } .sectionTitle3 { transform: translate(-10px, 24px) }"}}%%
gantt
    dateFormat YYYY-MM-DD
    axisFormat Day %-d
    tickInterval 1day
    weekday monday
    todayMarker off
    section Blitzy, 0.1 days
    none of your engineers :active, 2001-01-01, 2.3h
    section 1 engineer, 0.9 days
    held :2001-01-01, 21.5h
```

That is what makes this worth budget for a team with other work waiting. A request that would have occupied one of your engineers for the best part of a working day was instead built, checked and brought to your branch as a reviewed change, and the capacity it would have used stayed on your other priorities. The five hours include the acceptance runs and the review the change went through, so what arrived was tested and verified rather than merely written.

# 2. What You Can Do Now

Your Python code can now produce the numbers 1 to 10 in a single call, from a component that runs wherever Python 3 does with nothing installed alongside it.

**Completed hours by capability.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "xyChart": {"width": 600, "height": 38, "showDataLabel": true, "showDataLabelOutsideBar": true, "plotReservedSpacePercent": 45, "xAxis": {"labelFontSize": 15, "labelPadding": 8, "showTick": false, "axisLineWidth": 1}, "yAxis": {"showLabel": false, "showTick": false, "showTitle": false, "showAxisLine": false}}, "themeVariables": {"xyChart": {"backgroundColor": "#FFFFFF", "plotColorPalette": "#5B39F3", "xAxisLabelColor": "#333333", "xAxisLineColor": "#C9C2E8", "dataLabelColor": "#333333"}}, "themeCSS": ".left-axis text { font-size-adjust: 0.52 } .bar-plot-0 text { font-size: 15px; font-weight: 600 } .bar-plot-0 rect { rx: 2px }"}}%%
xychart-beta horizontal
    x-axis ["Print 1 to 10 from Python"]
    y-axis 0 --> 6
    bar [5]
```

| Capability | What it gives you | Hours | Value |
|---|---|---|---|
| Print 1 to 10 from Python | Your Python code gets the 1-to-10 sequence on demand from one call, with no package, setting or install step in the way. Loading the component produces no output and starts nothing, so it can be brought into a project without disturbing work already running there. | 5 | $500 |

One capability carries the whole of the completed work, because the request asked for a single component: it is counted at its five completed hours, which at $100 an hour represent $500 of engineering cost avoided.

# 3. What Is On Your Branch

Four billed lines are what this delivery put on your branch, and all four are production code. They make up one self-contained Python module that is itself the product, needing no manifest, no configuration file and no build step to run, so there is nothing else you have to keep in step with it.

Billed lines are the total the work is charged for: code, comments and removed lines count, and blank lines do not. Every one of the four is code, so the whole of what you own is the working component and none of it is commentary or whitespace.

| Category | Files | Code | Comments | Removed | Blank |
|---|---|---|---|---|---|
| Production code | 1 | 4 | 0 | 0 | 0 |

Production code is the lines your project runs with, and here it is the class and its one method. Whoever maintains this repository imports the module from the repository root and calls that method; the component reads no file, no environment setting and no network, and loading it has no side effect, so it can be loaded by your own code and by tooling that scans the repository without anything happening. The existing Node.js service is untouched and neither file depends on the other, so a maintainer changing one of them has nothing to reconcile in the other.

# 4. How It Was Proven

The work reached you already checked. Six reviews read the delivered code against the plan and against the project's own rules, and three test runs exercised the product the way a user of it would — loading it from the interpreter a caller would use and examining what it produced. The Project Guide holds the evidence those checks recorded. What matters here is that the component was run and inspected before it reached you: that the sequence it writes is the one asked for, that it writes nothing else, and that the rest of the repository is as it was.

**How the work was checked.**

```mermaid
%%{init: {"theme": "base", "fontFamily": "Inter, Segoe UI, Helvetica, Arial, sans-serif", "layout": "dagre", "htmlLabels": true, "flowchart": {"theme": "base", "look": "classic", "htmlLabels": true, "padding": 3, "nodeSpacing": 16, "rankSpacing": 22, "diagramPadding": 2, "wrappingWidth": 200}, "themeVariables": {"fontSize": "15px", "primaryColor": "#F4F1FE", "primaryTextColor": "#333333", "primaryBorderColor": "#F4F1FE", "lineColor": "#5B39F3"}, "themeCSS": ".nodeLabel { display: block; box-sizing: border-box; width: 172px; padding: 10px 0 } .nodeLabel b { display: block; font-size: 28px; line-height: 34px; font-weight: 600; color: #5B39F3 }"}}%%
flowchart LR
    tile0["<b>6</b>reviews"] --> tile1["<b>3</b>test runs"]
```

The five completed hours include that testing, review and correction, which is part of what your engineers were spared. Running the change through those checks, reading it against the plan and putting right what the runs turned up is work your own engineers would otherwise have done before letting it near the branch.

# 5. How We Calculated This

Each figure in this report rests on the following, so you can put in your own rate or your own team and reach your own number.

- **Hours — 5.** The hours an engineer working with an AI coding assistant would need for the completed work, with its testing, review and corrections included. They are the completed hours the Project Guide states.
- **Cost avoided — $500.** Those five hours at $100 an hour. This is the engineering cost avoided, before the price of Blitzy.
- **Working time for one engineer — 0.6 working days.** Those hours for one engineer who works 8 hours a day, 40 hours a week and 2,080 hours a year. It counts no weekends; the calendar days in the comparison do.
- **Calendar days — 0.9 for one engineer, 0.1 for Blitzy.** A team divides the work evenly among its engineers, and each of them works 8 hours a day on 5 of every 7 calendar days. Here the comparison is one engineer, who would be tied up for the whole of those 0.9 calendar days.
- **Blitzy ties up no engineer while the run works.** The time your team spends approving the plan before it and reviewing the pull request after it is not counted in this report.
- **Blitzy's run time — 2 hours.** Each clock hour in which the run was working is counted and the hours it waited are left out. It works around the clock, so 24 of those hours are one calendar day.
- **Billed lines — 4.** The lines this delivery is billed for at commit `5136677a3c3ad8022e66c7ab6f37b0d6a386ee14`. The bill also charges the current Project Guide and the current Value Report once each, and those lines are not in this report's figures.
