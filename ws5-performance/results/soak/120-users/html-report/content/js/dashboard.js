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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9998563863207971, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Search - Open product reviews"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - View stock levels"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - Open product reviews"], "isController": false}, {"data": [0.9966887417218543, 500, 1500, "Basket - Remove product"], "isController": false}, {"data": [0.9999048162954502, 500, 1500, "Search - Search for a product"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - View basket"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose address"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose card"], "isController": false}, {"data": [1.0, 500, 1500, "Log in"], "isController": false}, {"data": [0.9990494296577946, 500, 1500, "Basket - Add product"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Place order"], "isController": false}, {"data": [0.9997220034286244, 500, 1500, "Browse - View all products"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 55705, 0, 0.0, 9.909415671842702, 4, 2138, 8.0, 13.0, 16.0, 36.0, 7.685054187185322, 86.52107129972677, 1.519649585611683], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Search - Open product reviews", 5243, 0, 0.0, 8.063131794774021, 4, 68, 7.0, 12.0, 13.0, 15.0, 0.7266896921361032, 0.33660429202052305, 0.1232640449363256], "isController": false}, {"data": ["Browse - View stock levels", 1584, 0, 0.0, 16.074494949494973, 11, 49, 15.0, 21.0, 25.0, 33.0, 0.22022456788575237, 1.724805697698959, 0.035270340950452526], "isController": false}, {"data": ["Browse - Open product reviews", 19510, 0, 0.0, 8.073808303434175, 4, 85, 7.0, 12.0, 13.0, 15.0, 2.701467737468845, 1.2485934362884243, 0.45824945154562446], "isController": false}, {"data": ["Basket - Remove product", 302, 0, 0.0, 45.029801324503325, 18, 2138, 34.0, 55.69999999999999, 71.84999999999997, 101.90999999999991, 0.04343300200568426, 0.01772948714685158, 0.040291760921314645], "isController": false}, {"data": ["Search - Search for a product", 5253, 0, 0.0, 9.214353702646115, 5, 560, 8.0, 13.0, 14.0, 22.0, 0.7261596920961257, 3.414832899896543, 0.12665221892726322], "isController": false}, {"data": ["Basket - View basket", 524, 0, 0.0, 16.711832061068698, 11, 174, 16.0, 21.0, 23.0, 33.0, 0.07493238567698908, 0.09083744703252739, 0.067547738293209], "isController": false}, {"data": ["Checkout - Choose address", 219, 0, 0.0, 8.29223744292238, 4, 60, 6.0, 12.0, 15.0, 46.00000000000023, 0.031370773898370154, 0.02083998828251459, 0.028216014636829573], "isController": false}, {"data": ["Checkout - Choose card", 217, 0, 0.0, 8.235023041474664, 4, 39, 6.0, 12.0, 16.0, 33.45999999999998, 0.031197959969710663, 0.015941976709572727, 0.02796918564374834], "isController": false}, {"data": ["Log in", 528, 0, 0.0, 10.962121212121216, 6, 42, 10.0, 15.0, 16.0, 22.420000000000073, 0.07551250897604894, 0.08834303776633712, 0.017912628800313607], "isController": false}, {"data": ["Basket - Add product", 526, 0, 0.0, 30.205323193916342, 12, 608, 25.0, 46.0, 56.0, 89.76000000000022, 0.07502155800093506, 0.040181962310795204, 0.07258242137926135], "isController": false}, {"data": ["Checkout - Place order", 216, 0, 0.0, 62.16203703703705, 39, 372, 57.0, 79.30000000000001, 85.14999999999998, 125.46999999999986, 0.031096716402697292, 0.01314929511949993, 0.03195011026737273], "isController": false}, {"data": ["Browse - View all products", 21583, 0, 0.0, 10.067275170272977, 5, 2098, 8.0, 13.0, 15.0, 20.0, 2.977970222781369, 79.55600919375695, 0.5031141099034929], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 55705, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
