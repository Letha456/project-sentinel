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
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 57.0, "minX": 0.0, "maxY": 874.0, "series": [{"data": [[0.0, 57.0], [0.1, 141.0], [0.2, 157.0], [0.3, 165.0], [0.4, 168.0], [0.5, 174.0], [0.6, 175.0], [0.7, 191.0], [0.8, 218.0], [0.9, 244.0], [1.0, 255.0], [1.1, 278.0], [1.2, 283.0], [1.3, 301.0], [1.4, 312.0], [1.5, 336.0], [1.6, 338.0], [1.7, 343.0], [1.8, 356.0], [1.9, 368.0], [2.0, 379.0], [2.1, 393.0], [2.2, 408.0], [2.3, 411.0], [2.4, 418.0], [2.5, 420.0], [2.6, 433.0], [2.7, 435.0], [2.8, 445.0], [2.9, 446.0], [3.0, 452.0], [3.1, 456.0], [3.2, 461.0], [3.3, 465.0], [3.4, 473.0], [3.5, 475.0], [3.6, 479.0], [3.7, 479.0], [3.8, 483.0], [3.9, 484.0], [4.0, 485.0], [4.1, 486.0], [4.2, 488.0], [4.3, 492.0], [4.4, 495.0], [4.5, 499.0], [4.6, 501.0], [4.7, 502.0], [4.8, 507.0], [4.9, 509.0], [5.0, 509.0], [5.1, 510.0], [5.2, 517.0], [5.3, 520.0], [5.4, 522.0], [5.5, 525.0], [5.6, 527.0], [5.7, 530.0], [5.8, 532.0], [5.9, 532.0], [6.0, 532.0], [6.1, 533.0], [6.2, 533.0], [6.3, 534.0], [6.4, 535.0], [6.5, 535.0], [6.6, 535.0], [6.7, 535.0], [6.8, 536.0], [6.9, 536.0], [7.0, 536.0], [7.1, 536.0], [7.2, 536.0], [7.3, 536.0], [7.4, 536.0], [7.5, 536.0], [7.6, 537.0], [7.7, 537.0], [7.8, 537.0], [7.9, 537.0], [8.0, 537.0], [8.1, 538.0], [8.2, 538.0], [8.3, 538.0], [8.4, 538.0], [8.5, 539.0], [8.6, 539.0], [8.7, 539.0], [8.8, 539.0], [8.9, 539.0], [9.0, 539.0], [9.1, 539.0], [9.2, 540.0], [9.3, 540.0], [9.4, 540.0], [9.5, 540.0], [9.6, 540.0], [9.7, 540.0], [9.8, 540.0], [9.9, 540.0], [10.0, 540.0], [10.1, 540.0], [10.2, 540.0], [10.3, 541.0], [10.4, 541.0], [10.5, 541.0], [10.6, 541.0], [10.7, 541.0], [10.8, 541.0], [10.9, 541.0], [11.0, 541.0], [11.1, 541.0], [11.2, 541.0], [11.3, 541.0], [11.4, 542.0], [11.5, 542.0], [11.6, 542.0], [11.7, 542.0], [11.8, 542.0], [11.9, 542.0], [12.0, 542.0], [12.1, 542.0], [12.2, 543.0], [12.3, 543.0], [12.4, 543.0], [12.5, 543.0], [12.6, 543.0], [12.7, 543.0], [12.8, 543.0], [12.9, 543.0], [13.0, 544.0], [13.1, 544.0], [13.2, 544.0], [13.3, 544.0], [13.4, 544.0], [13.5, 545.0], [13.6, 545.0], [13.7, 545.0], [13.8, 545.0], [13.9, 545.0], [14.0, 546.0], [14.1, 546.0], [14.2, 546.0], [14.3, 547.0], [14.4, 547.0], [14.5, 547.0], [14.6, 547.0], [14.7, 547.0], [14.8, 547.0], [14.9, 547.0], [15.0, 547.0], [15.1, 548.0], [15.2, 548.0], [15.3, 548.0], [15.4, 548.0], [15.5, 548.0], [15.6, 548.0], [15.7, 548.0], [15.8, 548.0], [15.9, 549.0], [16.0, 549.0], [16.1, 549.0], [16.2, 549.0], [16.3, 549.0], [16.4, 549.0], [16.5, 549.0], [16.6, 549.0], [16.7, 549.0], [16.8, 549.0], [16.9, 550.0], [17.0, 550.0], [17.1, 550.0], [17.2, 550.0], [17.3, 550.0], [17.4, 550.0], [17.5, 550.0], [17.6, 550.0], [17.7, 551.0], [17.8, 551.0], [17.9, 551.0], [18.0, 551.0], [18.1, 551.0], [18.2, 551.0], [18.3, 551.0], [18.4, 551.0], [18.5, 551.0], [18.6, 551.0], [18.7, 551.0], [18.8, 551.0], [18.9, 551.0], [19.0, 552.0], [19.1, 552.0], [19.2, 552.0], [19.3, 552.0], [19.4, 552.0], [19.5, 552.0], [19.6, 552.0], [19.7, 552.0], [19.8, 552.0], [19.9, 553.0], [20.0, 553.0], [20.1, 553.0], [20.2, 553.0], [20.3, 553.0], [20.4, 553.0], [20.5, 553.0], [20.6, 554.0], [20.7, 554.0], [20.8, 554.0], [20.9, 554.0], [21.0, 554.0], [21.1, 554.0], [21.2, 555.0], [21.3, 555.0], [21.4, 555.0], [21.5, 555.0], [21.6, 555.0], [21.7, 555.0], [21.8, 556.0], [21.9, 556.0], [22.0, 556.0], [22.1, 556.0], [22.2, 556.0], [22.3, 557.0], [22.4, 557.0], [22.5, 557.0], [22.6, 557.0], [22.7, 557.0], [22.8, 557.0], [22.9, 557.0], [23.0, 558.0], [23.1, 558.0], [23.2, 558.0], [23.3, 558.0], [23.4, 558.0], [23.5, 558.0], [23.6, 558.0], [23.7, 558.0], [23.8, 558.0], [23.9, 559.0], [24.0, 559.0], [24.1, 559.0], [24.2, 559.0], [24.3, 559.0], [24.4, 559.0], [24.5, 559.0], [24.6, 559.0], [24.7, 559.0], [24.8, 559.0], [24.9, 559.0], [25.0, 559.0], [25.1, 560.0], [25.2, 560.0], [25.3, 560.0], [25.4, 560.0], [25.5, 560.0], [25.6, 560.0], [25.7, 560.0], [25.8, 560.0], [25.9, 561.0], [26.0, 561.0], [26.1, 561.0], [26.2, 561.0], [26.3, 561.0], [26.4, 561.0], [26.5, 561.0], [26.6, 561.0], [26.7, 562.0], [26.8, 562.0], [26.9, 562.0], [27.0, 562.0], [27.1, 562.0], [27.2, 562.0], [27.3, 562.0], [27.4, 562.0], [27.5, 562.0], [27.6, 563.0], [27.7, 563.0], [27.8, 563.0], [27.9, 563.0], [28.0, 563.0], [28.1, 563.0], [28.2, 563.0], [28.3, 563.0], [28.4, 564.0], [28.5, 564.0], [28.6, 564.0], [28.7, 564.0], [28.8, 564.0], [28.9, 564.0], [29.0, 564.0], [29.1, 564.0], [29.2, 565.0], [29.3, 565.0], [29.4, 565.0], [29.5, 565.0], [29.6, 565.0], [29.7, 565.0], [29.8, 565.0], [29.9, 565.0], [30.0, 565.0], [30.1, 565.0], [30.2, 565.0], [30.3, 566.0], [30.4, 566.0], [30.5, 566.0], [30.6, 566.0], [30.7, 566.0], [30.8, 567.0], [30.9, 567.0], [31.0, 567.0], [31.1, 567.0], [31.2, 567.0], [31.3, 567.0], [31.4, 568.0], [31.5, 568.0], [31.6, 568.0], [31.7, 568.0], [31.8, 568.0], [31.9, 568.0], [32.0, 568.0], [32.1, 568.0], [32.2, 568.0], [32.3, 568.0], [32.4, 568.0], [32.5, 569.0], [32.6, 569.0], [32.7, 569.0], [32.8, 569.0], [32.9, 569.0], [33.0, 569.0], [33.1, 569.0], [33.2, 569.0], [33.3, 569.0], [33.4, 569.0], [33.5, 569.0], [33.6, 570.0], [33.7, 570.0], [33.8, 570.0], [33.9, 570.0], [34.0, 570.0], [34.1, 570.0], [34.2, 570.0], [34.3, 570.0], [34.4, 570.0], [34.5, 570.0], [34.6, 570.0], [34.7, 570.0], [34.8, 571.0], [34.9, 571.0], [35.0, 571.0], [35.1, 571.0], [35.2, 571.0], [35.3, 571.0], [35.4, 571.0], [35.5, 571.0], [35.6, 571.0], [35.7, 572.0], [35.8, 572.0], [35.9, 572.0], [36.0, 572.0], [36.1, 572.0], [36.2, 572.0], [36.3, 572.0], [36.4, 572.0], [36.5, 572.0], [36.6, 572.0], [36.7, 572.0], [36.8, 572.0], [36.9, 572.0], [37.0, 573.0], [37.1, 573.0], [37.2, 573.0], [37.3, 573.0], [37.4, 573.0], [37.5, 573.0], [37.6, 573.0], [37.7, 573.0], [37.8, 573.0], [37.9, 573.0], [38.0, 573.0], [38.1, 573.0], [38.2, 573.0], [38.3, 573.0], [38.4, 574.0], [38.5, 574.0], [38.6, 574.0], [38.7, 574.0], [38.8, 574.0], [38.9, 574.0], [39.0, 574.0], [39.1, 574.0], [39.2, 574.0], [39.3, 574.0], [39.4, 574.0], [39.5, 574.0], [39.6, 574.0], [39.7, 574.0], [39.8, 574.0], [39.9, 575.0], [40.0, 575.0], [40.1, 575.0], [40.2, 575.0], [40.3, 575.0], [40.4, 575.0], [40.5, 575.0], [40.6, 575.0], [40.7, 575.0], [40.8, 575.0], [40.9, 575.0], [41.0, 576.0], [41.1, 576.0], [41.2, 576.0], [41.3, 576.0], [41.4, 576.0], [41.5, 576.0], [41.6, 576.0], [41.7, 576.0], [41.8, 576.0], [41.9, 577.0], [42.0, 577.0], [42.1, 577.0], [42.2, 577.0], [42.3, 577.0], [42.4, 577.0], [42.5, 577.0], [42.6, 577.0], [42.7, 578.0], [42.8, 578.0], [42.9, 578.0], [43.0, 578.0], [43.1, 578.0], [43.2, 578.0], [43.3, 578.0], [43.4, 578.0], [43.5, 579.0], [43.6, 579.0], [43.7, 579.0], [43.8, 579.0], [43.9, 579.0], [44.0, 579.0], [44.1, 579.0], [44.2, 579.0], [44.3, 579.0], [44.4, 580.0], [44.5, 580.0], [44.6, 580.0], [44.7, 580.0], [44.8, 580.0], [44.9, 580.0], [45.0, 580.0], [45.1, 580.0], [45.2, 581.0], [45.3, 581.0], [45.4, 581.0], [45.5, 581.0], [45.6, 581.0], [45.7, 581.0], [45.8, 581.0], [45.9, 581.0], [46.0, 582.0], [46.1, 582.0], [46.2, 582.0], [46.3, 582.0], [46.4, 582.0], [46.5, 582.0], [46.6, 582.0], [46.7, 582.0], [46.8, 582.0], [46.9, 582.0], [47.0, 583.0], [47.1, 583.0], [47.2, 583.0], [47.3, 584.0], [47.4, 584.0], [47.5, 584.0], [47.6, 584.0], [47.7, 584.0], [47.8, 584.0], [47.9, 585.0], [48.0, 585.0], [48.1, 585.0], [48.2, 585.0], [48.3, 585.0], [48.4, 585.0], [48.5, 585.0], [48.6, 586.0], [48.7, 586.0], [48.8, 586.0], [48.9, 586.0], [49.0, 586.0], [49.1, 586.0], [49.2, 587.0], [49.3, 587.0], [49.4, 587.0], [49.5, 587.0], [49.6, 587.0], [49.7, 587.0], [49.8, 587.0], [49.9, 587.0], [50.0, 587.0], [50.1, 588.0], [50.2, 588.0], [50.3, 588.0], [50.4, 588.0], [50.5, 588.0], [50.6, 588.0], [50.7, 589.0], [50.8, 589.0], [50.9, 589.0], [51.0, 589.0], [51.1, 589.0], [51.2, 590.0], [51.3, 590.0], [51.4, 590.0], [51.5, 590.0], [51.6, 590.0], [51.7, 590.0], [51.8, 591.0], [51.9, 591.0], [52.0, 591.0], [52.1, 592.0], [52.2, 592.0], [52.3, 592.0], [52.4, 592.0], [52.5, 592.0], [52.6, 593.0], [52.7, 593.0], [52.8, 593.0], [52.9, 594.0], [53.0, 594.0], [53.1, 594.0], [53.2, 594.0], [53.3, 594.0], [53.4, 595.0], [53.5, 595.0], [53.6, 595.0], [53.7, 595.0], [53.8, 595.0], [53.9, 596.0], [54.0, 596.0], [54.1, 596.0], [54.2, 596.0], [54.3, 597.0], [54.4, 597.0], [54.5, 597.0], [54.6, 598.0], [54.7, 598.0], [54.8, 599.0], [54.9, 600.0], [55.0, 600.0], [55.1, 600.0], [55.2, 600.0], [55.3, 601.0], [55.4, 601.0], [55.5, 601.0], [55.6, 602.0], [55.7, 602.0], [55.8, 603.0], [55.9, 603.0], [56.0, 603.0], [56.1, 603.0], [56.2, 604.0], [56.3, 604.0], [56.4, 604.0], [56.5, 605.0], [56.6, 605.0], [56.7, 605.0], [56.8, 606.0], [56.9, 606.0], [57.0, 607.0], [57.1, 607.0], [57.2, 607.0], [57.3, 607.0], [57.4, 608.0], [57.5, 608.0], [57.6, 608.0], [57.7, 608.0], [57.8, 608.0], [57.9, 608.0], [58.0, 609.0], [58.1, 609.0], [58.2, 609.0], [58.3, 609.0], [58.4, 610.0], [58.5, 610.0], [58.6, 610.0], [58.7, 610.0], [58.8, 610.0], [58.9, 611.0], [59.0, 611.0], [59.1, 611.0], [59.2, 611.0], [59.3, 611.0], [59.4, 611.0], [59.5, 611.0], [59.6, 612.0], [59.7, 612.0], [59.8, 612.0], [59.9, 612.0], [60.0, 613.0], [60.1, 613.0], [60.2, 613.0], [60.3, 613.0], [60.4, 613.0], [60.5, 614.0], [60.6, 614.0], [60.7, 614.0], [60.8, 614.0], [60.9, 614.0], [61.0, 614.0], [61.1, 615.0], [61.2, 615.0], [61.3, 615.0], [61.4, 615.0], [61.5, 615.0], [61.6, 615.0], [61.7, 616.0], [61.8, 616.0], [61.9, 616.0], [62.0, 616.0], [62.1, 617.0], [62.2, 617.0], [62.3, 617.0], [62.4, 617.0], [62.5, 617.0], [62.6, 617.0], [62.7, 617.0], [62.8, 618.0], [62.9, 618.0], [63.0, 618.0], [63.1, 618.0], [63.2, 619.0], [63.3, 619.0], [63.4, 619.0], [63.5, 619.0], [63.6, 619.0], [63.7, 620.0], [63.8, 620.0], [63.9, 620.0], [64.0, 620.0], [64.1, 620.0], [64.2, 621.0], [64.3, 621.0], [64.4, 621.0], [64.5, 621.0], [64.6, 622.0], [64.7, 622.0], [64.8, 623.0], [64.9, 623.0], [65.0, 623.0], [65.1, 624.0], [65.2, 624.0], [65.3, 624.0], [65.4, 624.0], [65.5, 624.0], [65.6, 625.0], [65.7, 625.0], [65.8, 625.0], [65.9, 626.0], [66.0, 626.0], [66.1, 626.0], [66.2, 626.0], [66.3, 627.0], [66.4, 627.0], [66.5, 627.0], [66.6, 627.0], [66.7, 628.0], [66.8, 628.0], [66.9, 628.0], [67.0, 628.0], [67.1, 628.0], [67.2, 629.0], [67.3, 629.0], [67.4, 629.0], [67.5, 629.0], [67.6, 630.0], [67.7, 630.0], [67.8, 630.0], [67.9, 631.0], [68.0, 631.0], [68.1, 631.0], [68.2, 631.0], [68.3, 631.0], [68.4, 632.0], [68.5, 632.0], [68.6, 632.0], [68.7, 632.0], [68.8, 633.0], [68.9, 633.0], [69.0, 633.0], [69.1, 633.0], [69.2, 633.0], [69.3, 633.0], [69.4, 633.0], [69.5, 634.0], [69.6, 634.0], [69.7, 634.0], [69.8, 634.0], [69.9, 634.0], [70.0, 634.0], [70.1, 634.0], [70.2, 634.0], [70.3, 634.0], [70.4, 635.0], [70.5, 635.0], [70.6, 635.0], [70.7, 635.0], [70.8, 635.0], [70.9, 635.0], [71.0, 635.0], [71.1, 635.0], [71.2, 636.0], [71.3, 636.0], [71.4, 636.0], [71.5, 636.0], [71.6, 636.0], [71.7, 637.0], [71.8, 637.0], [71.9, 637.0], [72.0, 637.0], [72.1, 637.0], [72.2, 637.0], [72.3, 638.0], [72.4, 638.0], [72.5, 638.0], [72.6, 638.0], [72.7, 639.0], [72.8, 639.0], [72.9, 639.0], [73.0, 639.0], [73.1, 640.0], [73.2, 640.0], [73.3, 640.0], [73.4, 640.0], [73.5, 640.0], [73.6, 641.0], [73.7, 641.0], [73.8, 641.0], [73.9, 641.0], [74.0, 641.0], [74.1, 641.0], [74.2, 642.0], [74.3, 642.0], [74.4, 642.0], [74.5, 642.0], [74.6, 642.0], [74.7, 643.0], [74.8, 643.0], [74.9, 643.0], [75.0, 643.0], [75.1, 644.0], [75.2, 644.0], [75.3, 644.0], [75.4, 644.0], [75.5, 644.0], [75.6, 645.0], [75.7, 645.0], [75.8, 645.0], [75.9, 646.0], [76.0, 646.0], [76.1, 646.0], [76.2, 646.0], [76.3, 647.0], [76.4, 647.0], [76.5, 647.0], [76.6, 647.0], [76.7, 648.0], [76.8, 648.0], [76.9, 648.0], [77.0, 649.0], [77.1, 649.0], [77.2, 649.0], [77.3, 649.0], [77.4, 649.0], [77.5, 650.0], [77.6, 650.0], [77.7, 650.0], [77.8, 651.0], [77.9, 651.0], [78.0, 651.0], [78.1, 652.0], [78.2, 652.0], [78.3, 652.0], [78.4, 653.0], [78.5, 653.0], [78.6, 653.0], [78.7, 653.0], [78.8, 653.0], [78.9, 653.0], [79.0, 654.0], [79.1, 655.0], [79.2, 655.0], [79.3, 656.0], [79.4, 656.0], [79.5, 656.0], [79.6, 657.0], [79.7, 657.0], [79.8, 657.0], [79.9, 657.0], [80.0, 658.0], [80.1, 658.0], [80.2, 659.0], [80.3, 659.0], [80.4, 659.0], [80.5, 660.0], [80.6, 660.0], [80.7, 661.0], [80.8, 661.0], [80.9, 661.0], [81.0, 661.0], [81.1, 661.0], [81.2, 661.0], [81.3, 662.0], [81.4, 662.0], [81.5, 663.0], [81.6, 663.0], [81.7, 663.0], [81.8, 663.0], [81.9, 664.0], [82.0, 664.0], [82.1, 664.0], [82.2, 665.0], [82.3, 665.0], [82.4, 665.0], [82.5, 666.0], [82.6, 666.0], [82.7, 666.0], [82.8, 666.0], [82.9, 667.0], [83.0, 667.0], [83.1, 667.0], [83.2, 668.0], [83.3, 669.0], [83.4, 669.0], [83.5, 670.0], [83.6, 671.0], [83.7, 671.0], [83.8, 672.0], [83.9, 672.0], [84.0, 672.0], [84.1, 672.0], [84.2, 673.0], [84.3, 673.0], [84.4, 673.0], [84.5, 673.0], [84.6, 673.0], [84.7, 673.0], [84.8, 674.0], [84.9, 674.0], [85.0, 675.0], [85.1, 675.0], [85.2, 675.0], [85.3, 675.0], [85.4, 676.0], [85.5, 676.0], [85.6, 677.0], [85.7, 677.0], [85.8, 677.0], [85.9, 677.0], [86.0, 677.0], [86.1, 678.0], [86.2, 678.0], [86.3, 678.0], [86.4, 678.0], [86.5, 678.0], [86.6, 678.0], [86.7, 679.0], [86.8, 679.0], [86.9, 679.0], [87.0, 680.0], [87.1, 680.0], [87.2, 681.0], [87.3, 681.0], [87.4, 681.0], [87.5, 681.0], [87.6, 681.0], [87.7, 682.0], [87.8, 682.0], [87.9, 682.0], [88.0, 684.0], [88.1, 684.0], [88.2, 685.0], [88.3, 685.0], [88.4, 686.0], [88.5, 686.0], [88.6, 687.0], [88.7, 687.0], [88.8, 688.0], [88.9, 688.0], [89.0, 688.0], [89.1, 688.0], [89.2, 689.0], [89.3, 689.0], [89.4, 690.0], [89.5, 690.0], [89.6, 690.0], [89.7, 690.0], [89.8, 691.0], [89.9, 691.0], [90.0, 692.0], [90.1, 692.0], [90.2, 692.0], [90.3, 693.0], [90.4, 693.0], [90.5, 694.0], [90.6, 694.0], [90.7, 694.0], [90.8, 694.0], [90.9, 694.0], [91.0, 695.0], [91.1, 695.0], [91.2, 696.0], [91.3, 697.0], [91.4, 697.0], [91.5, 697.0], [91.6, 698.0], [91.7, 698.0], [91.8, 698.0], [91.9, 700.0], [92.0, 700.0], [92.1, 701.0], [92.2, 702.0], [92.3, 703.0], [92.4, 704.0], [92.5, 705.0], [92.6, 706.0], [92.7, 707.0], [92.8, 708.0], [92.9, 709.0], [93.0, 709.0], [93.1, 710.0], [93.2, 711.0], [93.3, 712.0], [93.4, 714.0], [93.5, 714.0], [93.6, 714.0], [93.7, 714.0], [93.8, 716.0], [93.9, 717.0], [94.0, 717.0], [94.1, 717.0], [94.2, 720.0], [94.3, 720.0], [94.4, 721.0], [94.5, 722.0], [94.6, 723.0], [94.7, 723.0], [94.8, 724.0], [94.9, 724.0], [95.0, 725.0], [95.1, 727.0], [95.2, 728.0], [95.3, 728.0], [95.4, 728.0], [95.5, 729.0], [95.6, 729.0], [95.7, 730.0], [95.8, 730.0], [95.9, 731.0], [96.0, 731.0], [96.1, 734.0], [96.2, 735.0], [96.3, 736.0], [96.4, 737.0], [96.5, 739.0], [96.6, 740.0], [96.7, 740.0], [96.8, 741.0], [96.9, 741.0], [97.0, 742.0], [97.1, 742.0], [97.2, 742.0], [97.3, 743.0], [97.4, 744.0], [97.5, 746.0], [97.6, 747.0], [97.7, 749.0], [97.8, 753.0], [97.9, 756.0], [98.0, 765.0], [98.1, 773.0], [98.2, 784.0], [98.3, 789.0], [98.4, 792.0], [98.5, 799.0], [98.6, 811.0], [98.7, 816.0], [98.8, 826.0], [98.9, 830.0], [99.0, 839.0], [99.1, 843.0], [99.2, 846.0], [99.3, 849.0], [99.4, 852.0], [99.5, 855.0], [99.6, 858.0], [99.7, 861.0], [99.8, 866.0], [99.9, 867.0], [100.0, 874.0]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1248.0, "series": [{"data": [[0.0, 1.0], [300.0, 22.0], [600.0, 918.0], [700.0, 164.0], [100.0, 18.0], [200.0, 13.0], [400.0, 59.0], [800.0, 37.0], [500.0, 1248.0]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 114.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 2366.0, "series": [{"data": [[0.0, 114.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2366.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 49.078328981723274, "minX": 1.79853696E12, "maxY": 49.07963936889556, "series": [{"data": [[1.79853696E12, 49.078328981723274], [1.79853702E12, 49.07963936889556]], "isOverall": false, "label": "Non-stop customers (Thread Group)", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 268.0, "minX": 1.0, "maxY": 609.1636516617585, "series": [{"data": [[2.0, 461.0], [3.0, 465.0], [4.0, 471.0], [5.0, 475.0], [6.0, 477.0], [7.0, 480.0], [8.0, 270.0], [9.0, 484.0], [10.0, 485.0], [11.0, 487.0], [12.0, 311.0], [13.0, 317.0], [14.0, 275.3333333333333], [15.0, 339.0], [16.0, 268.0], [17.0, 336.5], [18.0, 280.3333333333333], [19.0, 331.5], [20.0, 270.6666666666667], [21.0, 331.5], [22.0, 280.6666666666667], [23.0, 345.0], [24.0, 352.0], [25.0, 362.5], [26.0, 364.5], [27.0, 370.5], [28.0, 377.0], [29.0, 339.0], [30.0, 389.0], [31.0, 353.3333333333333], [32.0, 401.0], [33.0, 365.0], [34.0, 409.0], [35.0, 376.6666666666667], [36.0, 420.5], [37.0, 423.5], [38.0, 396.6666666666667], [39.0, 434.0], [40.0, 403.6666666666667], [41.0, 406.3333333333333], [42.0, 442.0], [43.0, 448.5], [44.0, 424.3333333333333], [45.0, 425.6666666666667], [46.0, 460.0], [47.0, 462.0], [48.0, 438.3333333333333], [49.0, 471.5], [50.0, 609.1636516617585], [1.0, 458.0]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}, {"data": [[49.07903225806447, 599.586693548388]], "isOverall": false, "label": "Bottleneck - Full product list-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2700.15, "minX": 1.79853696E12, "maxY": 606847.2666666667, "series": [{"data": [[1.79853696E12, 523867.4], [1.79853702E12, 606847.2666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79853696E12, 2700.15], [1.79853702E12, 3127.85]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 596.7641427328113, "minX": 1.79853696E12, "maxY": 602.0232907588281, "series": [{"data": [[1.79853696E12, 596.7641427328113], [1.79853702E12, 602.0232907588281]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 596.6814621409922, "minX": 1.79853696E12, "maxY": 601.9676934635605, "series": [{"data": [[1.79853696E12, 596.6814621409922], [1.79853702E12, 601.9676934635605]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79853696E12, "maxY": 0.18015665796344674, "series": [{"data": [[1.79853696E12, 0.18015665796344674], [1.79853702E12, 0.0]], "isOverall": false, "label": "Bottleneck - Full product list", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 57.0, "minX": 1.79853696E12, "maxY": 874.0, "series": [{"data": [[1.79853696E12, 874.0], [1.79853702E12, 749.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79853696E12, 57.0], [1.79853702E12, 458.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79853696E12, 685.0], [1.79853702E12, 698.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79853696E12, 856.5], [1.79853702E12, 742.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79853696E12, 604.0], [1.79853702E12, 579.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79853696E12, 743.0], [1.79853702E12, 723.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 168.5, "minX": 20.0, "maxY": 728.0, "series": [{"data": [[65.0, 686.0], [71.0, 728.0], [75.0, 675.0], [72.0, 647.0], [74.0, 714.0], [77.0, 657.5], [79.0, 573.0], [78.0, 648.0], [20.0, 168.5], [81.0, 613.0], [80.0, 599.0], [82.0, 610.0], [84.0, 538.0], [87.0, 574.0], [85.0, 639.0], [89.0, 562.0], [88.0, 573.5], [90.0, 578.5], [91.0, 552.0], [97.0, 537.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 97.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 168.5, "minX": 20.0, "maxY": 728.0, "series": [{"data": [[65.0, 686.0], [71.0, 728.0], [75.0, 675.0], [72.0, 647.0], [74.0, 714.0], [77.0, 657.5], [79.0, 573.0], [78.0, 648.0], [20.0, 168.5], [81.0, 613.0], [80.0, 599.0], [82.0, 610.0], [84.0, 537.5], [87.0, 574.0], [85.0, 639.0], [89.0, 561.0], [88.0, 573.5], [90.0, 578.0], [91.0, 551.0], [97.0, 537.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 97.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 19.983333333333334, "minX": 1.79853696E12, "maxY": 21.35, "series": [{"data": [[1.79853696E12, 19.983333333333334], [1.79853702E12, 21.35]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 19.15, "minX": 1.79853696E12, "maxY": 22.183333333333334, "series": [{"data": [[1.79853696E12, 19.15], [1.79853702E12, 22.183333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 19.15, "minX": 1.79853696E12, "maxY": 22.183333333333334, "series": [{"data": [[1.79853696E12, 19.15], [1.79853702E12, 22.183333333333334]], "isOverall": false, "label": "Bottleneck - Full product list-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 19.15, "minX": 1.79853696E12, "maxY": 22.183333333333334, "series": [{"data": [[1.79853696E12, 19.15], [1.79853702E12, 22.183333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

