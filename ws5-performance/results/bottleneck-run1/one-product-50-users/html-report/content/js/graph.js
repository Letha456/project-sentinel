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
        data: {"result": {"minY": 63.0, "minX": 0.0, "maxY": 785.0, "series": [{"data": [[0.0, 63.0], [0.1, 130.0], [0.2, 136.0], [0.3, 148.0], [0.4, 151.0], [0.5, 158.0], [0.6, 165.0], [0.7, 183.0], [0.8, 196.0], [0.9, 206.0], [1.0, 217.0], [1.1, 227.0], [1.2, 263.0], [1.3, 277.0], [1.4, 281.0], [1.5, 285.0], [1.6, 298.0], [1.7, 318.0], [1.8, 326.0], [1.9, 336.0], [2.0, 343.0], [2.1, 358.0], [2.2, 366.0], [2.3, 371.0], [2.4, 380.0], [2.5, 385.0], [2.6, 387.0], [2.7, 393.0], [2.8, 397.0], [2.9, 407.0], [3.0, 409.0], [3.1, 411.0], [3.2, 418.0], [3.3, 419.0], [3.4, 430.0], [3.5, 440.0], [3.6, 446.0], [3.7, 450.0], [3.8, 455.0], [3.9, 459.0], [4.0, 464.0], [4.1, 470.0], [4.2, 481.0], [4.3, 484.0], [4.4, 486.0], [4.5, 487.0], [4.6, 488.0], [4.7, 488.0], [4.8, 489.0], [4.9, 489.0], [5.0, 489.0], [5.1, 489.0], [5.2, 490.0], [5.3, 490.0], [5.4, 491.0], [5.5, 491.0], [5.6, 492.0], [5.7, 492.0], [5.8, 492.0], [5.9, 493.0], [6.0, 493.0], [6.1, 493.0], [6.2, 493.0], [6.3, 493.0], [6.4, 493.0], [6.5, 493.0], [6.6, 493.0], [6.7, 494.0], [6.8, 494.0], [6.9, 494.0], [7.0, 494.0], [7.1, 494.0], [7.2, 494.0], [7.3, 495.0], [7.4, 495.0], [7.5, 495.0], [7.6, 495.0], [7.7, 495.0], [7.8, 496.0], [7.9, 496.0], [8.0, 496.0], [8.1, 496.0], [8.2, 496.0], [8.3, 496.0], [8.4, 497.0], [8.5, 497.0], [8.6, 497.0], [8.7, 497.0], [8.8, 497.0], [8.9, 497.0], [9.0, 497.0], [9.1, 497.0], [9.2, 498.0], [9.3, 498.0], [9.4, 498.0], [9.5, 498.0], [9.6, 498.0], [9.7, 498.0], [9.8, 498.0], [9.9, 498.0], [10.0, 498.0], [10.1, 499.0], [10.2, 499.0], [10.3, 499.0], [10.4, 499.0], [10.5, 499.0], [10.6, 499.0], [10.7, 499.0], [10.8, 499.0], [10.9, 499.0], [11.0, 499.0], [11.1, 499.0], [11.2, 500.0], [11.3, 500.0], [11.4, 500.0], [11.5, 500.0], [11.6, 500.0], [11.7, 500.0], [11.8, 500.0], [11.9, 500.0], [12.0, 500.0], [12.1, 500.0], [12.2, 501.0], [12.3, 501.0], [12.4, 501.0], [12.5, 501.0], [12.6, 501.0], [12.7, 502.0], [12.8, 502.0], [12.9, 502.0], [13.0, 503.0], [13.1, 503.0], [13.2, 503.0], [13.3, 503.0], [13.4, 503.0], [13.5, 504.0], [13.6, 504.0], [13.7, 504.0], [13.8, 504.0], [13.9, 505.0], [14.0, 505.0], [14.1, 505.0], [14.2, 505.0], [14.3, 506.0], [14.4, 506.0], [14.5, 506.0], [14.6, 507.0], [14.7, 507.0], [14.8, 507.0], [14.9, 508.0], [15.0, 508.0], [15.1, 508.0], [15.2, 509.0], [15.3, 509.0], [15.4, 509.0], [15.5, 509.0], [15.6, 509.0], [15.7, 509.0], [15.8, 510.0], [15.9, 510.0], [16.0, 510.0], [16.1, 510.0], [16.2, 510.0], [16.3, 510.0], [16.4, 510.0], [16.5, 511.0], [16.6, 511.0], [16.7, 511.0], [16.8, 511.0], [16.9, 511.0], [17.0, 511.0], [17.1, 512.0], [17.2, 512.0], [17.3, 512.0], [17.4, 512.0], [17.5, 512.0], [17.6, 512.0], [17.7, 512.0], [17.8, 512.0], [17.9, 512.0], [18.0, 512.0], [18.1, 512.0], [18.2, 512.0], [18.3, 513.0], [18.4, 513.0], [18.5, 513.0], [18.6, 513.0], [18.7, 513.0], [18.8, 513.0], [18.9, 513.0], [19.0, 513.0], [19.1, 513.0], [19.2, 513.0], [19.3, 513.0], [19.4, 513.0], [19.5, 514.0], [19.6, 514.0], [19.7, 514.0], [19.8, 514.0], [19.9, 514.0], [20.0, 514.0], [20.1, 514.0], [20.2, 514.0], [20.3, 514.0], [20.4, 514.0], [20.5, 514.0], [20.6, 514.0], [20.7, 514.0], [20.8, 514.0], [20.9, 514.0], [21.0, 515.0], [21.1, 515.0], [21.2, 515.0], [21.3, 515.0], [21.4, 515.0], [21.5, 515.0], [21.6, 515.0], [21.7, 515.0], [21.8, 515.0], [21.9, 515.0], [22.0, 515.0], [22.1, 515.0], [22.2, 516.0], [22.3, 516.0], [22.4, 516.0], [22.5, 516.0], [22.6, 516.0], [22.7, 516.0], [22.8, 516.0], [22.9, 516.0], [23.0, 516.0], [23.1, 516.0], [23.2, 517.0], [23.3, 517.0], [23.4, 517.0], [23.5, 517.0], [23.6, 517.0], [23.7, 517.0], [23.8, 517.0], [23.9, 517.0], [24.0, 517.0], [24.1, 517.0], [24.2, 517.0], [24.3, 517.0], [24.4, 518.0], [24.5, 518.0], [24.6, 518.0], [24.7, 518.0], [24.8, 518.0], [24.9, 518.0], [25.0, 518.0], [25.1, 518.0], [25.2, 518.0], [25.3, 519.0], [25.4, 519.0], [25.5, 519.0], [25.6, 519.0], [25.7, 519.0], [25.8, 519.0], [25.9, 519.0], [26.0, 520.0], [26.1, 520.0], [26.2, 520.0], [26.3, 520.0], [26.4, 520.0], [26.5, 520.0], [26.6, 520.0], [26.7, 521.0], [26.8, 521.0], [26.9, 521.0], [27.0, 521.0], [27.1, 521.0], [27.2, 521.0], [27.3, 521.0], [27.4, 521.0], [27.5, 521.0], [27.6, 521.0], [27.7, 522.0], [27.8, 522.0], [27.9, 522.0], [28.0, 522.0], [28.1, 522.0], [28.2, 522.0], [28.3, 522.0], [28.4, 522.0], [28.5, 522.0], [28.6, 522.0], [28.7, 522.0], [28.8, 522.0], [28.9, 523.0], [29.0, 523.0], [29.1, 523.0], [29.2, 523.0], [29.3, 523.0], [29.4, 523.0], [29.5, 523.0], [29.6, 523.0], [29.7, 524.0], [29.8, 524.0], [29.9, 524.0], [30.0, 524.0], [30.1, 524.0], [30.2, 524.0], [30.3, 524.0], [30.4, 524.0], [30.5, 524.0], [30.6, 524.0], [30.7, 525.0], [30.8, 525.0], [30.9, 525.0], [31.0, 525.0], [31.1, 525.0], [31.2, 525.0], [31.3, 525.0], [31.4, 525.0], [31.5, 526.0], [31.6, 526.0], [31.7, 526.0], [31.8, 526.0], [31.9, 526.0], [32.0, 526.0], [32.1, 526.0], [32.2, 526.0], [32.3, 526.0], [32.4, 527.0], [32.5, 527.0], [32.6, 527.0], [32.7, 527.0], [32.8, 527.0], [32.9, 527.0], [33.0, 527.0], [33.1, 528.0], [33.2, 528.0], [33.3, 528.0], [33.4, 528.0], [33.5, 528.0], [33.6, 528.0], [33.7, 529.0], [33.8, 529.0], [33.9, 529.0], [34.0, 529.0], [34.1, 529.0], [34.2, 529.0], [34.3, 530.0], [34.4, 530.0], [34.5, 530.0], [34.6, 530.0], [34.7, 531.0], [34.8, 531.0], [34.9, 531.0], [35.0, 531.0], [35.1, 531.0], [35.2, 531.0], [35.3, 531.0], [35.4, 532.0], [35.5, 532.0], [35.6, 532.0], [35.7, 532.0], [35.8, 532.0], [35.9, 533.0], [36.0, 533.0], [36.1, 533.0], [36.2, 533.0], [36.3, 533.0], [36.4, 533.0], [36.5, 533.0], [36.6, 533.0], [36.7, 533.0], [36.8, 534.0], [36.9, 534.0], [37.0, 534.0], [37.1, 534.0], [37.2, 534.0], [37.3, 534.0], [37.4, 535.0], [37.5, 535.0], [37.6, 535.0], [37.7, 535.0], [37.8, 535.0], [37.9, 535.0], [38.0, 535.0], [38.1, 536.0], [38.2, 536.0], [38.3, 536.0], [38.4, 536.0], [38.5, 536.0], [38.6, 536.0], [38.7, 536.0], [38.8, 536.0], [38.9, 536.0], [39.0, 537.0], [39.1, 537.0], [39.2, 537.0], [39.3, 537.0], [39.4, 537.0], [39.5, 537.0], [39.6, 537.0], [39.7, 537.0], [39.8, 537.0], [39.9, 537.0], [40.0, 537.0], [40.1, 537.0], [40.2, 537.0], [40.3, 537.0], [40.4, 537.0], [40.5, 538.0], [40.6, 538.0], [40.7, 538.0], [40.8, 538.0], [40.9, 538.0], [41.0, 538.0], [41.1, 538.0], [41.2, 538.0], [41.3, 538.0], [41.4, 538.0], [41.5, 539.0], [41.6, 539.0], [41.7, 539.0], [41.8, 539.0], [41.9, 539.0], [42.0, 539.0], [42.1, 539.0], [42.2, 539.0], [42.3, 539.0], [42.4, 539.0], [42.5, 539.0], [42.6, 540.0], [42.7, 540.0], [42.8, 540.0], [42.9, 540.0], [43.0, 540.0], [43.1, 540.0], [43.2, 540.0], [43.3, 540.0], [43.4, 540.0], [43.5, 540.0], [43.6, 541.0], [43.7, 541.0], [43.8, 541.0], [43.9, 541.0], [44.0, 541.0], [44.1, 541.0], [44.2, 541.0], [44.3, 541.0], [44.4, 541.0], [44.5, 541.0], [44.6, 541.0], [44.7, 541.0], [44.8, 541.0], [44.9, 541.0], [45.0, 541.0], [45.1, 542.0], [45.2, 542.0], [45.3, 542.0], [45.4, 542.0], [45.5, 542.0], [45.6, 542.0], [45.7, 542.0], [45.8, 542.0], [45.9, 542.0], [46.0, 543.0], [46.1, 543.0], [46.2, 543.0], [46.3, 543.0], [46.4, 543.0], [46.5, 543.0], [46.6, 543.0], [46.7, 544.0], [46.8, 544.0], [46.9, 544.0], [47.0, 544.0], [47.1, 544.0], [47.2, 544.0], [47.3, 544.0], [47.4, 544.0], [47.5, 544.0], [47.6, 544.0], [47.7, 544.0], [47.8, 544.0], [47.9, 545.0], [48.0, 545.0], [48.1, 545.0], [48.2, 545.0], [48.3, 545.0], [48.4, 545.0], [48.5, 545.0], [48.6, 545.0], [48.7, 545.0], [48.8, 546.0], [48.9, 546.0], [49.0, 546.0], [49.1, 546.0], [49.2, 546.0], [49.3, 546.0], [49.4, 546.0], [49.5, 546.0], [49.6, 546.0], [49.7, 546.0], [49.8, 547.0], [49.9, 547.0], [50.0, 547.0], [50.1, 547.0], [50.2, 547.0], [50.3, 547.0], [50.4, 547.0], [50.5, 548.0], [50.6, 548.0], [50.7, 548.0], [50.8, 548.0], [50.9, 548.0], [51.0, 548.0], [51.1, 548.0], [51.2, 548.0], [51.3, 548.0], [51.4, 548.0], [51.5, 548.0], [51.6, 548.0], [51.7, 548.0], [51.8, 549.0], [51.9, 549.0], [52.0, 549.0], [52.1, 549.0], [52.2, 549.0], [52.3, 549.0], [52.4, 549.0], [52.5, 549.0], [52.6, 549.0], [52.7, 549.0], [52.8, 549.0], [52.9, 549.0], [53.0, 549.0], [53.1, 549.0], [53.2, 550.0], [53.3, 550.0], [53.4, 550.0], [53.5, 550.0], [53.6, 550.0], [53.7, 550.0], [53.8, 550.0], [53.9, 550.0], [54.0, 550.0], [54.1, 550.0], [54.2, 551.0], [54.3, 551.0], [54.4, 551.0], [54.5, 551.0], [54.6, 551.0], [54.7, 551.0], [54.8, 551.0], [54.9, 551.0], [55.0, 552.0], [55.1, 552.0], [55.2, 552.0], [55.3, 552.0], [55.4, 552.0], [55.5, 553.0], [55.6, 553.0], [55.7, 553.0], [55.8, 553.0], [55.9, 553.0], [56.0, 553.0], [56.1, 553.0], [56.2, 554.0], [56.3, 554.0], [56.4, 554.0], [56.5, 554.0], [56.6, 554.0], [56.7, 554.0], [56.8, 554.0], [56.9, 555.0], [57.0, 555.0], [57.1, 555.0], [57.2, 555.0], [57.3, 555.0], [57.4, 555.0], [57.5, 556.0], [57.6, 556.0], [57.7, 556.0], [57.8, 556.0], [57.9, 556.0], [58.0, 556.0], [58.1, 557.0], [58.2, 557.0], [58.3, 557.0], [58.4, 558.0], [58.5, 558.0], [58.6, 558.0], [58.7, 559.0], [58.8, 559.0], [58.9, 559.0], [59.0, 560.0], [59.1, 560.0], [59.2, 560.0], [59.3, 560.0], [59.4, 561.0], [59.5, 561.0], [59.6, 561.0], [59.7, 561.0], [59.8, 561.0], [59.9, 561.0], [60.0, 561.0], [60.1, 561.0], [60.2, 561.0], [60.3, 562.0], [60.4, 562.0], [60.5, 562.0], [60.6, 562.0], [60.7, 562.0], [60.8, 562.0], [60.9, 562.0], [61.0, 563.0], [61.1, 563.0], [61.2, 563.0], [61.3, 563.0], [61.4, 563.0], [61.5, 563.0], [61.6, 564.0], [61.7, 564.0], [61.8, 564.0], [61.9, 564.0], [62.0, 564.0], [62.1, 564.0], [62.2, 564.0], [62.3, 564.0], [62.4, 564.0], [62.5, 564.0], [62.6, 565.0], [62.7, 565.0], [62.8, 565.0], [62.9, 566.0], [63.0, 566.0], [63.1, 566.0], [63.2, 566.0], [63.3, 566.0], [63.4, 566.0], [63.5, 566.0], [63.6, 567.0], [63.7, 567.0], [63.8, 567.0], [63.9, 567.0], [64.0, 568.0], [64.1, 568.0], [64.2, 568.0], [64.3, 568.0], [64.4, 568.0], [64.5, 568.0], [64.6, 568.0], [64.7, 568.0], [64.8, 568.0], [64.9, 568.0], [65.0, 569.0], [65.1, 569.0], [65.2, 569.0], [65.3, 570.0], [65.4, 570.0], [65.5, 570.0], [65.6, 570.0], [65.7, 571.0], [65.8, 571.0], [65.9, 571.0], [66.0, 571.0], [66.1, 571.0], [66.2, 572.0], [66.3, 572.0], [66.4, 572.0], [66.5, 572.0], [66.6, 572.0], [66.7, 572.0], [66.8, 572.0], [66.9, 573.0], [67.0, 573.0], [67.1, 573.0], [67.2, 574.0], [67.3, 574.0], [67.4, 574.0], [67.5, 574.0], [67.6, 575.0], [67.7, 575.0], [67.8, 575.0], [67.9, 575.0], [68.0, 576.0], [68.1, 576.0], [68.2, 576.0], [68.3, 576.0], [68.4, 576.0], [68.5, 577.0], [68.6, 577.0], [68.7, 577.0], [68.8, 578.0], [68.9, 578.0], [69.0, 578.0], [69.1, 578.0], [69.2, 578.0], [69.3, 579.0], [69.4, 579.0], [69.5, 580.0], [69.6, 580.0], [69.7, 580.0], [69.8, 580.0], [69.9, 580.0], [70.0, 580.0], [70.1, 581.0], [70.2, 581.0], [70.3, 581.0], [70.4, 581.0], [70.5, 582.0], [70.6, 582.0], [70.7, 582.0], [70.8, 583.0], [70.9, 583.0], [71.0, 583.0], [71.1, 583.0], [71.2, 583.0], [71.3, 583.0], [71.4, 584.0], [71.5, 584.0], [71.6, 584.0], [71.7, 585.0], [71.8, 585.0], [71.9, 586.0], [72.0, 586.0], [72.1, 586.0], [72.2, 587.0], [72.3, 587.0], [72.4, 587.0], [72.5, 587.0], [72.6, 587.0], [72.7, 588.0], [72.8, 588.0], [72.9, 588.0], [73.0, 588.0], [73.1, 589.0], [73.2, 589.0], [73.3, 589.0], [73.4, 589.0], [73.5, 590.0], [73.6, 590.0], [73.7, 590.0], [73.8, 591.0], [73.9, 591.0], [74.0, 591.0], [74.1, 591.0], [74.2, 591.0], [74.3, 592.0], [74.4, 592.0], [74.5, 592.0], [74.6, 592.0], [74.7, 592.0], [74.8, 592.0], [74.9, 593.0], [75.0, 593.0], [75.1, 593.0], [75.2, 593.0], [75.3, 594.0], [75.4, 594.0], [75.5, 594.0], [75.6, 594.0], [75.7, 594.0], [75.8, 594.0], [75.9, 594.0], [76.0, 594.0], [76.1, 595.0], [76.2, 595.0], [76.3, 595.0], [76.4, 595.0], [76.5, 595.0], [76.6, 595.0], [76.7, 595.0], [76.8, 596.0], [76.9, 596.0], [77.0, 596.0], [77.1, 596.0], [77.2, 597.0], [77.3, 597.0], [77.4, 597.0], [77.5, 597.0], [77.6, 597.0], [77.7, 597.0], [77.8, 598.0], [77.9, 598.0], [78.0, 598.0], [78.1, 598.0], [78.2, 598.0], [78.3, 599.0], [78.4, 599.0], [78.5, 599.0], [78.6, 599.0], [78.7, 599.0], [78.8, 599.0], [78.9, 599.0], [79.0, 600.0], [79.1, 600.0], [79.2, 600.0], [79.3, 600.0], [79.4, 600.0], [79.5, 600.0], [79.6, 601.0], [79.7, 601.0], [79.8, 601.0], [79.9, 601.0], [80.0, 602.0], [80.1, 602.0], [80.2, 602.0], [80.3, 603.0], [80.4, 603.0], [80.5, 603.0], [80.6, 604.0], [80.7, 604.0], [80.8, 605.0], [80.9, 605.0], [81.0, 605.0], [81.1, 605.0], [81.2, 605.0], [81.3, 606.0], [81.4, 606.0], [81.5, 606.0], [81.6, 607.0], [81.7, 607.0], [81.8, 607.0], [81.9, 608.0], [82.0, 608.0], [82.1, 608.0], [82.2, 609.0], [82.3, 609.0], [82.4, 609.0], [82.5, 609.0], [82.6, 610.0], [82.7, 610.0], [82.8, 610.0], [82.9, 610.0], [83.0, 611.0], [83.1, 611.0], [83.2, 611.0], [83.3, 611.0], [83.4, 611.0], [83.5, 612.0], [83.6, 612.0], [83.7, 612.0], [83.8, 612.0], [83.9, 613.0], [84.0, 613.0], [84.1, 613.0], [84.2, 614.0], [84.3, 614.0], [84.4, 614.0], [84.5, 614.0], [84.6, 615.0], [84.7, 615.0], [84.8, 615.0], [84.9, 616.0], [85.0, 616.0], [85.1, 616.0], [85.2, 617.0], [85.3, 617.0], [85.4, 617.0], [85.5, 617.0], [85.6, 617.0], [85.7, 617.0], [85.8, 618.0], [85.9, 618.0], [86.0, 618.0], [86.1, 618.0], [86.2, 619.0], [86.3, 619.0], [86.4, 620.0], [86.5, 620.0], [86.6, 621.0], [86.7, 621.0], [86.8, 622.0], [86.9, 622.0], [87.0, 622.0], [87.1, 622.0], [87.2, 622.0], [87.3, 623.0], [87.4, 623.0], [87.5, 623.0], [87.6, 623.0], [87.7, 624.0], [87.8, 625.0], [87.9, 625.0], [88.0, 625.0], [88.1, 626.0], [88.2, 626.0], [88.3, 626.0], [88.4, 627.0], [88.5, 627.0], [88.6, 627.0], [88.7, 628.0], [88.8, 628.0], [88.9, 629.0], [89.0, 629.0], [89.1, 629.0], [89.2, 630.0], [89.3, 630.0], [89.4, 630.0], [89.5, 631.0], [89.6, 631.0], [89.7, 631.0], [89.8, 631.0], [89.9, 631.0], [90.0, 631.0], [90.1, 632.0], [90.2, 632.0], [90.3, 633.0], [90.4, 633.0], [90.5, 634.0], [90.6, 634.0], [90.7, 635.0], [90.8, 636.0], [90.9, 636.0], [91.0, 637.0], [91.1, 637.0], [91.2, 638.0], [91.3, 638.0], [91.4, 639.0], [91.5, 639.0], [91.6, 640.0], [91.7, 640.0], [91.8, 641.0], [91.9, 641.0], [92.0, 641.0], [92.1, 642.0], [92.2, 642.0], [92.3, 642.0], [92.4, 642.0], [92.5, 643.0], [92.6, 643.0], [92.7, 643.0], [92.8, 643.0], [92.9, 643.0], [93.0, 643.0], [93.1, 644.0], [93.2, 644.0], [93.3, 644.0], [93.4, 644.0], [93.5, 644.0], [93.6, 645.0], [93.7, 645.0], [93.8, 646.0], [93.9, 646.0], [94.0, 646.0], [94.1, 647.0], [94.2, 647.0], [94.3, 648.0], [94.4, 648.0], [94.5, 648.0], [94.6, 649.0], [94.7, 649.0], [94.8, 649.0], [94.9, 650.0], [95.0, 650.0], [95.1, 651.0], [95.2, 651.0], [95.3, 652.0], [95.4, 653.0], [95.5, 654.0], [95.6, 654.0], [95.7, 656.0], [95.8, 657.0], [95.9, 658.0], [96.0, 659.0], [96.1, 660.0], [96.2, 660.0], [96.3, 661.0], [96.4, 661.0], [96.5, 661.0], [96.6, 662.0], [96.7, 663.0], [96.8, 663.0], [96.9, 664.0], [97.0, 665.0], [97.1, 665.0], [97.2, 666.0], [97.3, 667.0], [97.4, 668.0], [97.5, 670.0], [97.6, 671.0], [97.7, 671.0], [97.8, 672.0], [97.9, 673.0], [98.0, 675.0], [98.1, 675.0], [98.2, 679.0], [98.3, 690.0], [98.4, 695.0], [98.5, 701.0], [98.6, 708.0], [98.7, 717.0], [98.8, 727.0], [98.9, 737.0], [99.0, 739.0], [99.1, 740.0], [99.2, 742.0], [99.3, 748.0], [99.4, 750.0], [99.5, 757.0], [99.6, 765.0], [99.7, 772.0], [99.8, 781.0], [99.9, 784.0]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1825.0, "series": [{"data": [[0.0, 1.0], [300.0, 33.0], [600.0, 527.0], [700.0, 41.0], [100.0, 21.0], [200.0, 22.0], [400.0, 224.0], [500.0, 1825.0]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 328.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 2366.0, "series": [{"data": [[0.0, 328.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2366.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 49.08611729769871, "minX": 1.79853702E12, "maxY": 49.08611729769871, "series": [{"data": [[1.79853702E12, 49.08611729769871]], "isOverall": false, "label": "Non-stop customers (Thread Group)", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 259.6666666666667, "minX": 1.0, "maxY": 559.7939581719592, "series": [{"data": [[2.0, 447.0], [3.0, 450.0], [4.0, 454.0], [5.0, 459.0], [6.0, 462.0], [7.0, 265.0], [8.0, 478.0], [9.0, 494.0], [10.0, 496.0], [11.0, 262.0], [12.0, 331.5], [13.0, 273.6666666666667], [14.0, 259.6666666666667], [15.0, 330.5], [16.0, 262.6666666666667], [17.0, 321.0], [18.0, 260.3333333333333], [19.0, 334.5], [20.0, 335.0], [21.0, 342.0], [22.0, 296.0], [23.0, 357.0], [24.0, 305.0], [25.0, 308.6666666666667], [26.0, 314.6666666666667], [27.0, 376.0], [28.0, 324.3333333333333], [29.0, 328.0], [30.0, 531.0], [31.0, 395.0], [32.0, 400.0], [33.0, 356.3333333333333], [34.0, 410.5], [35.0, 370.0], [36.0, 370.0], [37.0, 374.6666666666667], [38.0, 421.0], [39.0, 388.3333333333333], [40.0, 431.0], [41.0, 398.0], [42.0, 402.6666666666667], [43.0, 407.3333333333333], [44.0, 411.3333333333333], [45.0, 453.0], [46.0, 422.6666666666667], [47.0, 432.3333333333333], [48.0, 437.0], [49.0, 435.6666666666667], [50.0, 559.7939581719592], [1.0, 444.0]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}, {"data": [[49.08611729769871, 551.7123236822575]], "isOverall": false, "label": "Bottleneck - One product only-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6600.3, "minX": 1.79853702E12, "maxY": 40140.6, "series": [{"data": [[1.79853702E12, 40140.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79853702E12, 6600.3]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 551.7123236822575, "minX": 1.79853702E12, "maxY": 551.7123236822575, "series": [{"data": [[1.79853702E12, 551.7123236822575]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 551.6881959910921, "minX": 1.79853702E12, "maxY": 551.6881959910921, "series": [{"data": [[1.79853702E12, 551.6881959910921]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.04936896807720869, "minX": 1.79853702E12, "maxY": 0.04936896807720869, "series": [{"data": [[1.79853702E12, 0.04936896807720869]], "isOverall": false, "label": "Bottleneck - One product only", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 63.0, "minX": 1.79853702E12, "maxY": 785.0, "series": [{"data": [[1.79853702E12, 785.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79853702E12, 63.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79853702E12, 631.5]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79853702E12, 739.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79853702E12, 547.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79853702E12, 650.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 191.0, "minX": 39.0, "maxY": 708.5, "series": [{"data": [[39.0, 191.0], [74.0, 708.5], [75.0, 544.0], [79.0, 643.0], [78.0, 643.0], [82.0, 546.0], [83.0, 580.0], [81.0, 607.0], [87.0, 579.0], [86.0, 581.0], [89.0, 567.0], [88.0, 555.5], [90.0, 564.0], [93.0, 524.0], [92.0, 541.0], [94.0, 530.0], [95.0, 522.5], [97.0, 516.0], [99.0, 497.0], [100.0, 514.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 100.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 191.0, "minX": 39.0, "maxY": 708.5, "series": [{"data": [[39.0, 191.0], [74.0, 708.5], [75.0, 544.0], [79.0, 643.0], [78.0, 643.0], [82.0, 546.0], [83.0, 580.0], [81.0, 607.0], [87.0, 579.0], [86.0, 581.0], [89.0, 566.5], [88.0, 555.5], [90.0, 564.0], [93.0, 524.0], [92.0, 541.0], [94.0, 530.0], [95.0, 522.5], [97.0, 516.0], [99.0, 497.0], [100.0, 514.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 100.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 44.9, "minX": 1.79853702E12, "maxY": 44.9, "series": [{"data": [[1.79853702E12, 44.9]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 44.9, "minX": 1.79853702E12, "maxY": 44.9, "series": [{"data": [[1.79853702E12, 44.9]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79853702E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 44.9, "minX": 1.79853702E12, "maxY": 44.9, "series": [{"data": [[1.79853702E12, 44.9]], "isOverall": false, "label": "Bottleneck - One product only-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 44.9, "minX": 1.79853702E12, "maxY": 44.9, "series": [{"data": [[1.79853702E12, 44.9]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79853702E12, "title": "Total Transactions Per Second"}},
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

