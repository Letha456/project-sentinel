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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 3159, 0, 0.0, 9.017094017093997, 4, 99, 7.0, 13.0, 16.0, 30.0, 9.12154260617978, 102.357608201917, 1.7964229292452423], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Search - Open product reviews", 291, 0, 0.0, 7.336769759450176, 5, 16, 7.0, 11.0, 12.0, 13.079999999999984, 0.9286354802577202, 0.43033969888755214, 0.15752747213295762], "isController": false}, {"data": ["Browse - View stock levels", 92, 0, 0.0, 15.880434782608694, 12, 28, 14.5, 21.0, 24.349999999999994, 28.0, 0.27781049096964916, 2.175820446852135, 0.04449308644435788], "isController": false}, {"data": ["Browse - Open product reviews", 1110, 0, 0.0, 7.407207207207207, 5, 33, 7.0, 10.0, 11.0, 13.0, 3.46897765165839, 1.5861239868475745, 0.588460248563187], "isController": false}, {"data": ["Basket - Remove product", 17, 0, 0.0, 31.764705882352942, 19, 64, 27.0, 50.39999999999999, 64.0, 64.0, 0.2830125857361657, 0.11552662191183326, 0.26208903347040025], "isController": false}, {"data": ["Search - Search for a product", 299, 0, 0.0, 8.795986622073569, 6, 30, 8.0, 13.0, 14.0, 28.0, 0.9179945350158116, 4.298386121856867, 0.1601279464477603], "isController": false}, {"data": ["Basket - View basket", 29, 0, 0.0, 15.620689655172411, 13, 22, 15.0, 20.0, 21.5, 22.0, 0.27751196172248804, 0.33228356758373206, 0.24989720394736842], "isController": false}, {"data": ["Checkout - Choose address", 12, 0, 0.0, 7.083333333333332, 4, 14, 6.0, 13.100000000000003, 14.0, 14.0, 0.15071779349150327, 0.10007376929501752, 0.13543504848089025], "isController": false}, {"data": ["Checkout - Choose card", 12, 0, 0.0, 6.666666666666667, 5, 12, 6.0, 11.100000000000003, 12.0, 12.0, 0.1683808775450068, 0.08598551485961245, 0.15081379705894735], "isController": false}, {"data": ["Log in", 38, 0, 0.0, 11.0, 8, 19, 10.0, 16.0, 16.14999999999999, 19.0, 0.11248827013762053, 0.13150130860120837, 0.02666797625461424], "isController": false}, {"data": ["Basket - Add product", 30, 0, 0.0, 29.866666666666667, 12, 80, 22.0, 65.30000000000001, 75.6, 80.0, 0.24143120417836939, 0.12905409517620453, 0.23332848375167997], "isController": false}, {"data": ["Checkout - Place order", 10, 0, 0.0, 61.0, 42, 99, 52.5, 98.0, 99.0, 99.0, 0.20412329046744235, 0.08631385231679935, 0.2094257118799755], "isController": false}, {"data": ["Browse - View all products", 1219, 0, 0.0, 8.986874487284636, 6, 48, 8.0, 12.0, 14.0, 20.799999999999955, 3.522296803349505, 94.0976087426065, 0.5950755341596331], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 3159, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
