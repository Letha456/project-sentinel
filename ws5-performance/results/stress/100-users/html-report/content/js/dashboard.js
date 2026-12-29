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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 2117, 0, 0.0, 8.697685403873406, 5, 71, 8.0, 12.0, 15.0, 28.820000000000164, 6.076035107256227, 68.60704300850558, 1.1996999876943786], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Search - Open product reviews", 196, 0, 0.0, 7.244897959183677, 5, 15, 7.0, 8.0, 11.0, 14.030000000000001, 0.6190346848923953, 0.285314709851179, 0.10499939103252458], "isController": false}, {"data": ["Browse - View stock levels", 62, 0, 0.0, 17.2258064516129, 12, 51, 16.0, 21.400000000000006, 27.549999999999983, 51.0, 0.18803776526214586, 1.4727176537132909, 0.03011542334276555], "isController": false}, {"data": ["Browse - Open product reviews", 737, 0, 0.0, 7.27001356852103, 5, 41, 7.0, 9.0, 9.0, 14.620000000000005, 2.324085344702536, 1.0825599685759697, 0.3942508401946934], "isController": false}, {"data": ["Basket - Remove product", 11, 0, 0.0, 30.272727272727273, 25, 42, 29.0, 41.2, 42.0, 42.0, 0.15003341653368252, 0.06124410948347587, 0.13888480417229293], "isController": false}, {"data": ["Search - Search for a product", 199, 0, 0.0, 8.281407035175885, 6, 22, 7.0, 11.0, 15.0, 22.0, 0.6054115886121776, 2.867219966717574, 0.10558813530188438], "isController": false}, {"data": ["Basket - View basket", 20, 0, 0.0, 15.75, 12, 22, 15.0, 21.60000000000001, 22.0, 22.0, 0.2154151049071561, 0.26177984037740726, 0.19389463104777907], "isController": false}, {"data": ["Checkout - Choose address", 8, 0, 0.0, 8.375, 6, 15, 6.0, 15.0, 15.0, 15.0, 0.15024038461538464, 0.09975066551795372, 0.13494491577148438], "isController": false}, {"data": ["Checkout - Choose card", 8, 0, 0.0, 7.375, 5, 11, 7.0, 11.0, 11.0, 11.0, 0.15289643177952333, 0.0780719939128108, 0.1368826209315215], "isController": false}, {"data": ["Log in", 26, 0, 0.0, 11.153846153846153, 8, 18, 11.0, 14.900000000000002, 17.65, 18.0, 0.075733522861329, 0.08850274552225545, 0.017946318950275115], "isController": false}, {"data": ["Basket - Add product", 20, 0, 0.0, 17.349999999999998, 11, 71, 13.0, 26.300000000000015, 68.79999999999997, 71.0, 0.21936559470012723, 0.11725562329991665, 0.21192130327841882], "isController": false}, {"data": ["Checkout - Place order", 8, 0, 0.0, 52.25, 45, 67, 51.0, 67.0, 67.0, 67.0, 0.1564210855623338, 0.06614290043797905, 0.1604309034295323], "isController": false}, {"data": ["Browse - View all products", 822, 0, 0.0, 8.625304136253026, 6, 58, 8.0, 11.0, 12.0, 17.769999999999982, 2.3617567792763023, 63.09396333386966, 0.3990077371238285], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 2117, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
