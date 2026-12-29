/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [1.0, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Search - Open product reviews"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - View stock levels"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - Open product reviews"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - Remove product"], "isController": false}, {"data": [1.0, 500, 1500, "Search - Search for a product"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - View basket"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose address"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose card"], "isController": false}, {"data": [1.0, 500, 1500, "Log in"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - Add product"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Place order"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - View all products"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 3755, 0, 0.0, 15.318508655126495, 5, 257, 13.0, 24.0, 30.0, 74.64000000000033, 3.1570194709491153, 35.71780178410485, 0.6107020464086066], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Search - Open product reviews", 352, 0, 0.0, 12.38068181818182, 6, 95, 11.0, 19.69999999999999, 23.0, 31.0, 0.3053551662277186, 0.14109952176566418, 0.051784016684797124], "isController": false}, {"data": ["Browse - View stock levels", 120, 0, 0.0, 28.283333333333328, 13, 126, 24.0, 53.900000000000006, 65.89999999999998, 119.27999999999975, 0.11052257838123106, 0.8656162877123761, 0.017700881693869037], "isController": false}, {"data": ["Browse - Open product reviews", 1314, 0, 0.0, 12.491628614916278, 5, 50, 12.0, 20.0, 23.0, 31.84999999999991, 1.1361543509783119, 0.5248723785335135, 0.1927121229463405], "isController": false}, {"data": ["Basket - Remove product", 18, 0, 0.0, 82.44444444444444, 24, 230, 86.5, 140.90000000000015, 230.0, 230.0, 0.024150441148058303, 0.009858285546765988, 0.022365887065828736], "isController": false}, {"data": ["Search - Search for a product", 356, 0, 0.0, 14.016853932584265, 6, 72, 13.0, 23.30000000000001, 27.0, 38.29000000000002, 0.3042768851277835, 1.4287001025438744, 0.05306632814082549], "isController": false}, {"data": ["Basket - View basket", 30, 0, 0.0, 29.16666666666666, 13, 78, 27.0, 51.20000000000004, 71.94999999999999, 78.0, 0.03851575679610529, 0.046033350472845104, 0.034684241406492726], "isController": false}, {"data": ["Checkout - Choose address", 12, 0, 0.0, 9.000000000000002, 5, 12, 9.5, 12.0, 12.0, 12.0, 0.01657907389293234, 0.011008192048538002, 0.014897960117656161], "isController": false}, {"data": ["Checkout - Choose card", 12, 0, 0.0, 12.916666666666668, 6, 28, 11.5, 24.70000000000001, 28.0, 28.0, 0.016731781181765704, 0.008544264885707992, 0.014986164036988391], "isController": false}, {"data": ["Log in", 40, 0, 0.0, 19.099999999999998, 8, 46, 15.5, 34.9, 43.54999999999996, 46.0, 0.03829715528730526, 0.04477195510089386, 0.009079679565308139], "isController": false}, {"data": ["Basket - Add product", 30, 0, 0.0, 55.7, 22, 109, 57.0, 90.80000000000001, 107.35, 109.0, 0.03888654849476652, 0.020785062704559445, 0.0375814693444376], "isController": false}, {"data": ["Checkout - Place order", 12, 0, 0.0, 149.83333333333331, 56, 257, 143.5, 255.8, 257.0, 257.0, 0.016544011205810255, 0.006995660988394377, 0.016977537541118762], "isController": false}, {"data": ["Browse - View all products", 1459, 0, 0.0, 14.742974640164496, 7, 89, 13.0, 24.0, 28.0, 48.0, 1.2292796033951372, 32.84001252976306, 0.2076810267454675], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 3755, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
