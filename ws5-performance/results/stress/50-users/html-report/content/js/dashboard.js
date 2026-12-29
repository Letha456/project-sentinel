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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9995278564683664, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Search - Open product reviews"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - View stock levels"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - Open product reviews"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - Remove product"], "isController": false}, {"data": [1.0, 500, 1500, "Search - Search for a product"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - View basket"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose address"], "isController": false}, {"data": [1.0, 500, 1500, "Checkout - Choose card"], "isController": false}, {"data": [1.0, 500, 1500, "Log in"], "isController": false}, {"data": [1.0, 500, 1500, "Basket - Add product"], "isController": false}, {"data": [0.875, 500, 1500, "Checkout - Place order"], "isController": false}, {"data": [1.0, 500, 1500, "Browse - View all products"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1059, 0, 0.0, 30.915014164305934, 8, 883, 25.0, 52.0, 72.0, 105.400000000001, 3.0555627688765394, 34.26216168172087, 0.6042227051540621], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Search - Open product reviews", 98, 0, 0.0, 22.887755102040806, 9, 47, 22.5, 30.200000000000017, 36.0, 47.0, 0.3244216687191303, 0.14913724112475005, 0.05502612028926495], "isController": false}, {"data": ["Browse - View stock levels", 31, 0, 0.0, 72.67741935483873, 41, 122, 69.0, 99.2, 116.6, 122.0, 0.09393597808564537, 0.7357095158660897, 0.015044433990279141], "isController": false}, {"data": ["Browse - Open product reviews", 371, 0, 0.0, 23.547169811320774, 9, 94, 23.0, 31.0, 36.39999999999998, 63.95999999999981, 1.1730112558492474, 0.5321506062665993, 0.19898680559946885], "isController": false}, {"data": ["Basket - Remove product", 6, 0, 0.0, 100.66666666666667, 61, 142, 94.5, 142.0, 142.0, 142.0, 0.10751532093323299, 0.04388808999032362, 0.09943067277712074], "isController": false}, {"data": ["Search - Search for a product", 100, 0, 0.0, 30.280000000000005, 10, 77, 25.0, 52.80000000000001, 64.89999999999998, 76.94999999999997, 0.3133990635635981, 1.4973527817692631, 0.0546673249352831], "isController": false}, {"data": ["Basket - View basket", 10, 0, 0.0, 74.8, 38, 126, 69.0, 125.3, 126.0, 126.0, 0.1389313401317069, 0.16222676112840037, 0.12487539595431939], "isController": false}, {"data": ["Checkout - Choose address", 4, 0, 0.0, 14.75, 13, 17, 14.5, 17.0, 17.0, 17.0, 0.1367334381623026, 0.09076616659260271, 0.12264615522663566], "isController": false}, {"data": ["Checkout - Choose card", 4, 0, 0.0, 13.75, 8, 17, 15.0, 17.0, 17.0, 17.0, 0.14841199168892846, 0.07576403189002671, 0.1326866976476699], "isController": false}, {"data": ["Log in", 13, 0, 0.0, 40.23076923076923, 26, 81, 36.0, 70.99999999999999, 81.0, 81.0, 0.03828032979976443, 0.04468434831419316, 0.009058221068904594], "isController": false}, {"data": ["Basket - Add product", 10, 0, 0.0, 69.5, 32, 112, 75.0, 109.70000000000002, 112.0, 112.0, 0.13376494823296503, 0.07140226631263544, 0.1289969593555205], "isController": false}, {"data": ["Checkout - Place order", 4, 0, 0.0, 326.5, 99, 883, 162.0, 883.0, 883.0, 883.0, 0.15961691939345568, 0.0674942637669593, 0.1634358788906624], "isController": false}, {"data": ["Browse - View all products", 408, 0, 0.0, 30.61029411764707, 9, 96, 26.0, 50.0, 70.0, 86.90999999999997, 1.1772139846096585, 31.449087659161926, 0.1988847845092489], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1059, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
