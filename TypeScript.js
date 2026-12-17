function freqP(t, v) {  
  class AutoParams {
    constructor(t, v) {
      // console.log("Hello from AutoParams - " + this.numVarRnd);
      this.executed = 0;

      this.functionRegistry = {
        fileList: [],
        paramsList: [],
        initialize: function () {
          for (const key in globalThis) {
            if (typeof globalThis[key] == "function") {
              this.fileList.push(key);
              try {
                const funcString = globalThis[key].toString();
                const params = funcString
                  .substring(funcString.indexOf("(") + 1, funcString.indexOf(")"))
                  .split(",")
                  .map((param) => param.trim())
                  .filter((param) => param !== "");
                this.paramsList.push({ name: key, parameters: params });
              } catch (e) {
                Logger.log(`Error processing function: ${key}. Error: ${e}`);
                this.paramsList.push({
                  name: key,
                  parameters: ["(Unable to parse)"],
                });
              }
            }
          }
        },
        getFileList: function () {
          return this.fileList;
        },
        getParamsList: function () {
          return this.paramsList;
        },
        SCRIPT_DESCRIPTIONS: [
          "A randomly generated script to gather insights.",
          "Please fill out this script at your leisure. Content is randomized.",
          "Exploring the possibilities of programmatic script creation.",
          "This script was created by an algorithm. Enjoy!",
          "Your input helps us understand randomness better.",
          "An automated inquiry for diverse data points.",
          "Completely random, yet surprisingly functional.",
        ],
        getScriptDescList: function () {
          return this.SCRIPT_DESCRIPTIONS;
        },

        QUESTION_WORDS: [
          "Name",
          "Email",
          "Date",
          "Preference",
          "Opinion",
          "Favorite",
          "Quantity",
          "Description",
          "Rating",
          "Contact",
          "Experience",
          "Level",
          "Choice",
          "Details",
          "Location",
          "Time",
          "Duration",
          "Feedback",
        ],
        getQuestionWordsList: function () {
          return this.QUESTION_WORDS;
        },

        CHOICE_WORDS: [
          "Option A",
          "Choice B",
          "Value C",
          "Item D",
          "Selection E",
          "Yes",
          "No",
          "Maybe",
          "Agree",
          "Disagree",
          "Red",
          "Blue",
          "Green",
          "Small",
          "Medium",
          "Large",
        ],
        getChoiceWordsList: function () {
          return this.CHOICE_WORDS;
        },

        videoAlignments: [
          FormApp.Alignment.LEFT,
          FormApp.Alignment.CENTER,
          FormApp.Alignment.RIGHT,
        ],
        getVidAlignList: function () {
          return this.videoAlignments;
        },

        gridItemSetRows: [
          "Row1WhiteR",
          "Row1WhiteN",
          "Row1WhiteB",
          "Row1WhiteQ",
          "Row1WhiteK",
          "Row1WhiteB",
          "Row1WhiteN",
          "Row1WhiteR",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row2WhitePawn",
          "Row3",
          "Row3",
          "Row3",
          "Row3",
          "Row3",
          "Row3",
          "Row3",
          "Row3",
          "Row4",
          "Row4",
          "Row4",
          "Row4",
          "Row4",
          "Row4",
          "Row4",
          "Row4",
          "Row5",
          "Row5",
          "Row5",
          "Row5",
          "Row5",
          "Row5",
          "Row5",
          "Row5",
          "Row6",
          "Row6",
          "Row6",
          "Row6",
          "Row6",
          "Row6",
          "Row6",
          "Row6",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row7BlackPawn",
          "Row8BlackR",
          "Row8BlackN",
          "Row8BlackB",
          "Row8BlackQ",
          "Row8BlackK",
          "Row8BlackB",
          "Row8BlackN",
          "Row8BlackR",
        ],
        getGridRowsList: function () {
          return this.gridItemSetRows;
        },

        gridItemSetColumns: [
          "ColA",
          "ColB",
          "ColCO-O-O",
          "ColD",
          "ColE",
          "ColF",
          "ColGO-O",
          "ColH",
          "x",
          "+",
          "#",
          "=",
        ],
        getGridColsList: function () {
          return this.gridItemSetColumns;
        },

        checkboxGridItemSetRows: [
          "8", 
          "7", 
          "6", 
          "5", 
          "4", 
          "3", 
          "2", 
          "1"
        ],
        getBoxRowsList: function () {
          return this.checkboxGridItemSetRows;
        },

        checkboxGridItemSetColumns: [
          "a", 
          "b", 
          "c", 
          "d", 
          "e", 
          "f", 
          "g", 
          "h"
        ],
        getBoxColsList: function () {
          return this.checkboxGridItemSetColumns;
        },

        eventTypes: [
          // ScriptApp.EventType.CLOCK,
          // ScriptApp.EventType.ON_CHANGE,
          // ScriptApp.EventType.ON_EDIT,
          // ScriptApp.EventType.ON_EVENT_UPDATED,
          // ScriptApp.EventType.ON_FORM_SUBMIT,
          ScriptApp.EventType.ON_OPEN,
        ],
        getEventTypesList: function () {
          return this.eventTypes;
        },

        chords: [
          0,
          1,
          2,
          3, 
          4,
          5,
          6,
          7, 
          8,
          9,
          10, 
          11,
          12,
          13, 
          14
        ],
        getChordsList: function () {
          return this.chords;
        },

        htmlArray: [
          // "Untitled",
          "uiAccess",
          // "theWorks",
          // "theRoll",
          // "ssSheets",
          // "slideCard",
          // "Section3.Challenge1",
          // "editor",
          "edgarFriendly",
          "cors",
          // "playParam",
          // "cGWI",
          // "proMedia",
          "epaWebsite",
          // "callBack",
          // "oddChances",
          "jsGame",
          "checkOnDay",
          "userInterfaceAccess",
          // "styling",
          "popUpOpen",
          "congressLeg",
          "congressMembers",
          "jFundamentals",
          // "gnuFree",
          // "myGNUFreeJS",
        ],
        getHtmlList: function () {
          return this.htmlArray;
        },

        arrVidVals: [],
        vidTree: function () {
          var itemSheet = (function () {
            var ss = (function () {
              var ssApp = SpreadsheetApp;
              var ss = ssApp.openByUrl(
                "https://docs.google.com/spreadsheets/d/1TIzKrqGoZIxpmEt2SH_6IS9E-Yby8JdhD_byZhTjqbo/edit?gid=0#gid=0",
              );
              return ss;
            })();
            var sheet = ss.getSheetByName("001");
            return sheet;
          })();
          var itemArrays = itemSheet.getDataRange().getValues().slice(1);
          this.arrVidVals = itemArrays.map((val) => {
            return {
              Video: val[0],
              Description: val[1],
              "Data Entered": val[3],
              "Last Modified": val[4],
            };
          });
        },
        getVideoList: function () {
          // this.functionRegistry.gTree();
          return this.arrVidVals;
        },

        arrImgVals: [],
        imgTree: function () {
          var itemSheet = (function () {
            var ss = (function () {
              var ssApp = SpreadsheetApp;
              var ss = ssApp.openByUrl(
                "https://docs.google.com/spreadsheets/d/1V9McFbDwZ4JOuRDGGm3uk-yUX03k4TdyTbWNwHm5M7k/edit?gid=0#gid=0",
              );
              return ss;
            })();
            var sheet = ss.getSheetByName("001");
            return sheet;
          })();
          var itemArrays = itemSheet.getDataRange().getValues().slice(1);
          this.arrImgVals = itemArrays.map((val) => {
            return {
              Image: val[0],
              Description: val[1],
              "Data Entered": val[3],
              "Last Modified": val[4],
            };
          });
        },
        getImageList: function () {
          return this.arrImgVals;
        },

        folderTree: [],
        gTree: function () {
          let gtAP = autoGlobe
          var tree = DriveApp.getFolders(); // Iterator for folders
          // Corrected while loop: Call next() only once per iteration
          while (tree.hasNext()) {
            var folder = tree.next(); // Get the current folder
            // Now check if this 'folder' has files before adding its name
            if (folder) {
              try {
                let fofi = folder.getFiles();
                if (fofi.hasNext()) {
                  this.folderTree.push(folder.getName());
                }
              } catch (err) {
                Logger.log("Error getting folder tree", err.stack);
                this.functionRegistry.gTree();
              }
            }
          }
        },
        getFolderList: function () {
          // this.functionRegistry.gTree();
          return this.folderTree;
        },

        arrDomainVals: [],
        domainTree: function () {
          var itemSheet = (function () {
            var ss = (function () {
              var ssApp = SpreadsheetApp;
              var ss = ssApp.openByUrl(
                "https://docs.google.com/spreadsheets/d/1-vNcN0vCLcXgMY9uwcKukUgv_4njggRZ6fqoZs-hBFE/edit#gid=138098962",
              );
              return ss;
            })();
            var sheet = ss.getSheetByName("DomainListings");
            return sheet;
          })();
          var itemArrays = itemSheet.getDataRange().getValues().slice(1);
          for (const key in itemArrays) {
            if (String(itemArrays[key][0]).length > 0) {
              this.arrDomainVals.push(
                {
                  Domain: itemArrays[key][0],
                  Price: "$" + itemArrays[key][1] + ".00",
                  Email: itemArrays[key][2],
                  Status: itemArrays[key][3]
              })
            }
          }
          this.arrDomainVals = itemArrays.map((val) => {
            return {
              Domain: val[0],
              Price: val[1],
              Email: val[2],
            };
          });
        },
        getDomainList: function () {
          // this.functionRegistry.gTree();
          return this.arrDomainVals;
        },

        // Gets a cache that is common to all users of the script
        sCache: CacheService.getScriptCache(),

        start: new Date(0.1 * 1000).getMilliseconds(),

        threeTime: 3 * 60 * 1000,

        twoTime: 2 * 60 * 1000,

        maxTime: 6 * 60 * 1000, // This is a simple numerical value
        _startTime: null, // Private variable to store the timestamp when the process begins

        /**
         * Starts the global timer for your process.
         * This should be called only ONCE at the beginning of your main execution.
         */
        startProcessTimer: function () {
          if (this._startTime === null) {
            this._startTime = new Date().getTime();
            console.log(
              "Process timer started at:",
              new Date(this._startTime).toISOString(),
            );
          } else {
            console.warn(
              "Process timer has already started. Call resetProcessTimer() if you want to restart.",
            );
          }
        },

        /**
         * Resets the global timer. Call this if you want to start a completely new execution cycle.
         */
        resetProcessTimer: function () {
          this._startTime = null;
          console.log("Process timer reset.");
        },

        /**
         * Get the elapsed time since the process started.
         * Returns 0 if the timer hasn't been started.
         * @returns {number} Elapsed time in milliseconds.
         */
        get time() {
          if (this._startTime === null) {
            return 0;
          }
          return new Date().getTime() - this._startTime;
        },

        /**
         * Get the time remaining until the 'maxTime' timeout is reached.
         * Returns 'maxTime' if the timer hasn't been started.
         * Ensures the returned value is not negative.
         * @returns {number} Time left to execute in milliseconds.
         */
        get timeLeftToExecute() {
          if (this._startTime === null) {
            return this.maxTime; // Full time remaining if not started
          }
          const elapsed = this.time;
          const remaining = this.maxTime - elapsed;
          return Math.max(0, remaining); // Ensure remaining time doesn't go below zero
        },

        /**
         * Helper to get elapsed time in seconds for easier readability.
         * @returns {number} Elapsed time in seconds.
         */
        get elapsedTimeInSeconds() {
          return Math.floor(this.time / 1000);
        },

        /**
         * Helper to get time left in seconds for easier readability.
         * @returns {number} Time left in seconds.
         */
        get timeLeftInSeconds() {
          return Math.floor(this.timeLeftToExecute / 1000);
        },

        // You can add other functions and properties to functionRegistry here

        // Use a getter for 'time'
        // get time() {
        //   return Math.floor(
        //     (this.maxTime - (new Date().getTime() % (1000 * 60))) / 1000,
        //   );
        // },
        // Use a getter for 'time' to represent the remaining time in the current 6-minute cycle
        // get time() {
        //   // Get the current time in milliseconds since the Unix Epoch
        //   const currentTimeMs = new Date().getTime();

        //   // Calculate how many milliseconds have passed within the *current* 6-minute cycle
        //   // This uses the modulo operator with maxTime
        //   const msPassedInCurrentCycle = currentTimeMs % this.maxTime;

        //   // Calculate the remaining time in milliseconds for the current cycle
        //   const remainingMsInCycle = this.maxTime - msPassedInCurrentCycle;

        //   // Convert the remaining milliseconds to seconds and floor it
        //   return Math.floor(remainingMsInCycle / 1000);
        // },

        // ... other properties or methods ...

        // A hypothetical frequency-based order for the Zulu alphabet
        zuluFrequencyOrder: [
          "a",
          "u",
          "i",
          "e",
          "o",
          "m",
          "n",
          "s",
          "h",
          "k",
          "l",
          "t",
          "b",
          "p",
          "g",
          "d",
          "y",
          "z",
          "w",
          "v",
          "f",
          "r",
          "c",
          "j",
          "q",
          "x",
          "ng",
          "sh",
          "ph",
          "bh",
          "hl",
          "th",
          "ch",
          "kh",
          "ts",
          "mb",
          "tsh",
          "dl",
          "nc",
          "nd",
          "nq",
          "nt",
        ],
        getZuluFrequencyOrder: function () {
          return this.zuluFrequencyOrder;
        },

        zuluFreqPriority: new Map(),
        // Function to get the priority of the first letter/multigraph
        getZuluFreqPriority: function(word) {
          const lowercaseWord = word.toLowerCase();

          // Check for multigraphs first, as they are longer
          for (const key of this.zuluFrequencyOrder) {
            if (lowercaseWord.startsWith(key)) {
              return this.zuluFreqPriority.get(key);
            }
          }

          // If no multigraph is found, check for single letters
          if (lowercaseWord.length > 0) {
            return this.zuluFreqPriority.get(lowercaseWord.charAt(0));
          }

          return Infinity; // For empty strings
        },

        zuluOrder: [
          "a",
          "b",
          "bh",
          "c",
          "ch",
          "d",
          "dl",
          "e",
          "f",
          "g",
          "h",
          "hh",
          "hl",
          "i",
          "j",
          "k",
          "kh",
          "l",
          "m",
          "n",
          "o",
          "p",
          "ph",
          "q",
          "r",
          "s",
          "sh",
          "t",
          "th",
          "ts",
          "tsh",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
        ],
        getZuluOrder: function () {
          return this.zuluOrder;
        },

        zuluPriority: new Map(),
        // Function to get the priority of the first letter/multigraph
        getZuluPriority: function(word) {
          const lowercaseWord = word.toLowerCase();

          // Check for multigraphs first, as they are longer
          for (const key of this.zuluOrder) {
            if (lowercaseWord.startsWith(key)) {
              return this.zuluPriority.get(key);
            }
          }

          // If no multigraph is found, check for single letters
          if (lowercaseWord.length > 0) {
            return this.zuluPriority.get(lowercaseWord.charAt(0));
          }

          return Infinity; // For empty strings
        },

        customOrder: [
          "e",
          "t",
          "a",
          "o",
          "n",
          "r",
          "i",
          "s",
          "h",
          "d",
          "l",
          "f",
          "c",
          "m",
          "u",
          "g",
          "y",
          "p",
          "w",
          "b",
          "v",
          "k",
          "x",
          "j",
          "q",
          "z",
        ],

        // Step 1: Create a lookup map for quick access to priority/rank
        // Lower index in customOrder means higher priority (comes earlier in sort)
        freqPriority: new Map(),
        getFreqPriority: function () {
          return this.freqPriority;
        },
        privateApps: ["driveManager","folderManager","formsUrls","matchManager","validateFiles","searchUrlsTree","validateFolders","validGroup","gsFiles","gsFParams","mis","misSt","wwAccess","vidFactor","testlt","seoYoutube","resolveParams","paramVals","funcHandle","handleGetData","testClassResolve","coSortCIKS","seoPictTime","createFormFunction","dtlsTv","postToDrive","epaC","prose","postToDiscord","yahooSort","createRandomFunction","pictBing","coSortTickers","stockPro","handleFormSubmission","dtlsVegas","coSortTitles","pastSeo","furtFolder","driveSheetsFilter","driveVideoFormsFilter","isValidUrl","postFromSpreadsheet","misCx","misStC"],
        paramsSort: function () {
          let paramsSort = [];  
          while (paramsSort.length === 0) {
            let varRnd = this.numVarRnd;
            let rndCustomer = this.customOrder[varRnd];
            // console.log("Hello from new AutoParams().numVarRnd - " + rndCustomer);
            let customGroup = this.paramsList.map((customerWk1, index) => {
              let bl = this.privateApps; 
              let sblx = [customerWk1.name];
              if (sblx.length > 0) {
                bl.forEach((s) => {
                  if (sblx.indexOf(String(s)) > -1) {
                    sblx.pop()
                  }
                })
              }
              let customerWk3 = null; 
              if (sblx.length > 0) {
                customerWk3 = sblx.map((customerWk2) => {
                  if (String(customerWk2)[0] === rndCustomer) {
                    // console.log("Hello from this.fileList - " + customerWk2);
                    // return this.paramsList[index] //.indexOf(customerWk2)
                    return customerWk1
                  }
                })
              }
              if (customerWk3) {
                return customerWk3[0]
              }
            }).filter((isIn) => {
              return isIn != null
            });
            // console.log("These is the customGroup", customGroup);
            paramsSort = customGroup.sort((a,b) => {
              let i = Math.random()
              let tSorted = a;
              let zSorted = b;
              if ((i > .3 && i < .5) || (i < .3)) {
                return zSorted.name - tSorted.name
              }
              else {
                i = Math.random()
                if ((i > .8) || (i < .3)) {
                  return tSorted.name - zSorted.name
                }
                else {
                  i = Math.random()
                  if ((i > .5 && i < .8)) {
                    return zSorted
                  }
                  else {
                    i = Math.random()
                    if ((i > .5 && i < .8) || (i > .3 && i < .5)) {
                      return tSorted
                    }
                  }
                }
              }
            })
          }
          return paramsSort;
        },
        proSort: function () {
          let proSort = [];
          while (proSort.length === 0) {
            let varRnd = this.numVarRnd;
            let rndCustomer = this.customOrder[varRnd];
            // console.log("Hello from new AutoParams().numVarRnd - " + rndCustomer);
            let customGroup = this.fileList.map((customerWk1) => {
              let bl = this.privateApps; 
              let sblx = [customerWk1];
              bl.forEach((s) => {
                if (sblx.indexOf(String(s)) > -1) {
                  sblx.pop()
                }
              })
              if (sblx.length > 0) {
                sblx.map((customerWk2) => {
                  if (String(customerWk2).indexOf(rndCustomer) === 0) {
                    // console.log("Hello from this.fileList - " + customerWk2);
                    return this.fileList.indexOf(customerWk2)
                  }
                })
                return sblx[0]
              }
            }).filter((isIn) => {
              return isIn != null
            });
            // console.log("These is the customGroup", customGroup);
            proSort = customGroup.sort((a,b) => {
              let i = Math.random()
              let tSorted = a;
              let zSorted = b;
              if ((i > .3 && i < .5) || (i < .3)) {
                return zSorted - tSorted
              }
              else {
                i = Math.random()
                if ((i > .8) || (i < .3)) {
                  return tSorted - zSorted
                }
                else {
                  i = Math.random()
                  if ((i > .5 && i < .8)) {
                    return zSorted
                  }
                  else {
                    i = Math.random()
                    if ((i > .5 && i < .8) || (i > .3 && i < .5)) {
                      return tSorted
                    }
                  }
                }
              }
            })
          }
          return proSort;
        },
        numVarRnd: (function () {
          var numLen = [
            Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), Math.random(), 
          ];
          var len = numLen[Math.floor(Math.random() * numLen.length)];
          var rnd = Math.floor(Math.random() * 26);
          var res = Math.floor(rnd * len);
          return res;
        })(),
      };

          // Set some global variables
      // this.functionRegistry.initialize();
      // this.functionRegistry.startProcessTimer();
      this.functionRegistry.zuluFrequencyOrder.forEach((char, index) => {
        this.functionRegistry.zuluFreqPriority.set(char, index);
      });
      this.functionRegistry.zuluOrder.forEach((char, index) => {
        this.functionRegistry.zuluPriority.set(char, index);
      });
      this.functionRegistry.customOrder.forEach((char, index) => {
        this.functionRegistry.freqPriority.set(char, index);
      });

      // Example array to sort (e.g., letters from a scrambled word)
      // const scrambledWordLetters = ["l", "e", "h", "l", "o"]; // To form "hello"

      // scrambledWordLetters.sort((a, b) => {
      //   const priorityA = charPriority.get(a);
      //   const priorityB = charPriority.get(b);

      //   // Handle cases where a character might not be in your customOrder (optional, but good practice)
      //   // For this example, assuming all characters are in customOrder
      //   if (priorityA === undefined || priorityB === undefined) {
      //     // You might throw an error, put them at the end, or define custom logic
      //     // For simplicity, let's assume all chars are found.
      //     console.warn("Character not found in custom order:", a, b);
      //     // Fallback to alphabetical for unknown chars, or push them to end
      //     if (priorityA === undefined && priorityB !== undefined) return 1; // Unknown to end
      //     if (priorityA !== undefined && priorityB === undefined) return -1; // Known to front
      //     return 0; // Both unknown, keep original order
      //   }

      //   // Compare based on their priorities (lower index means higher priority, so a - b)
      //   return priorityA - priorityB;
      // });

      // console.log(scrambledWordLetters); // Output based on your custom order: ["e", "l", "l", "o", "h"]

      // // Let's try sorting the custom order itself to show it works
      // const arrToSort = [
      //   "e",
      //   "t",
      //   "a",
      //   "o",
      //   "n",
      //   "r",
      //   "i",
      //   "s",
      //   "h",
      //   "d",
      //   "l",
      //   "f",
      //   "c",
      //   "m",
      //   "u",
      //   "g",
      //   "y",
      //   "p",
      //   "w",
      //   "b",
      //   "v",
      //   "k",
      //   "x",
      //   "j",
      //   "q",
      //   "z",
      // ];
      // arrToSort.sort((a, b) => {
      //   const priorityA = charPriority.get(a);
      //   const priorityB = charPriority.get(b);
      //   return priorityA - priorityB;
      // });
      // console.log(arrToSort); // Output: ["e", "t", "a", "o", "n", "r", "i", "s", "h", "d", "l", "f", "c", "m", "u", "g", "y", "p", "w", "b", "v", "k", "x", "j", "q", "z"] (the original custom order, as expected)

      // // Example with a different mix
      // const mixedLetters = ["z", "a", "q", "e", "s"];
      // mixedLetters.sort((a, b) => {
      //   const priorityA = charPriority.get(a);
      //   const priorityB = charPriority.get(b);
      //   return priorityA - priorityB;
      // });
      // console.log(mixedLetters); // Output: ["e", "a", "s", "q", "z"] (e first, then a, then s, q, z)
      // htmlArray = [
      //   `index proMedia epaWebsite callBack oddChances jsGame checkOnDay uiAccess popUpOpen congressLeg congressMembers jFundamentals gnuFree myGNUFreeJS Section3.Challenge1 cors edgarFriendly editor ssForms styling theRoll theWorks uiAccess cGWI`,
      // ]
      //   .toString()
      //   .split(" ");
      // const allFolders = folderManager();
      this.uniqueCoArray = function () {
        var secSheet = (function () {
          var ss = (function () {
            var ssApp = SpreadsheetApp;
            var ss = ssApp.openByUrl(
              "https://docs.google.com/spreadsheets/d/1-vNcN0vCLcXgMY9uwcKukUgv_4njggRZ6fqoZs-hBFE/edit#gid=138098962",
            );
            return ss;
          })();
          var sheet = ss.getSheetByName("sec");
          return sheet;
        })();
        var secArrays = secSheet.getDataRange().getValues().slice(1);
        var arrVals = secArrays.map((val) => {
          return { cik: val[0], ticker: val[1], title: val[2] };
        });
        var rndArrVals = [];
        while (rndArrVals.length !== arrVals.length) {
          rndArrVals.push(
            arrVals[Math.floor(Math.random() * Math.floor(arrVals.length)).valueOf()],
          );
        }
        return rndArrVals;
      };
      this.uniqueItemArray = function () {
        var itemSheet = (function () {
          var ss = (function () {
            var ssApp = SpreadsheetApp;
            var ss = ssApp.openByUrl(
              "https://docs.google.com/spreadsheets/d/1-vNcN0vCLcXgMY9uwcKukUgv_4njggRZ6fqoZs-hBFE/edit#gid=138098962",
            );
            return ss;
          })();
          var sheet = ss.getSheetByName("items");
          return sheet;
        })();
        var itemArrays = itemSheet.getDataRange().getValues().slice(1);
        var arrVals = itemArrays.map((val) => {
          return {
            SKU: val[0],
            Description: val[1],
            "Pack Size": val[2],
            "Data Entered": val[3],
            "Last Modified": val[4],
          };
        });
        var rndArrVals = [];
        while (rndArrVals.length !== arrVals.length) {
          rndArrVals.push(
            arrVals[Math.floor(Math.random() * Math.floor(arrVals.length)).valueOf()],
          );
        }
        return rndArrVals;
      };
      this.uniqueVideoItemArray = function () {
        let vidIA = autoGlobe;
        this.functionRegistry.vidTree();
        var arrVals = this.functionRegistry.getVideoList();
        var rndArrVals = [];
        while (rndArrVals.length !== arrVals.length) {
          rndArrVals.push(
            arrVals[Math.floor(Math.random() * Math.floor(arrVals.length)).valueOf()],
          );
        }
        return rndArrVals;
      };
      this.uniqueImageItemArray = function () {
        let imgIA = autoGlobe;
        this.functionRegistry.imgTree();
        var arrVals = this.functionRegistry.getImageList();
        var rndArrVals = [];
        while (rndArrVals.length !== arrVals.length) {
          rndArrVals.push(
            arrVals[Math.floor(Math.random() * Math.floor(arrVals.length)).valueOf()],
          );
        }
        return rndArrVals;
      };
      this.arrD = function () {
        let arrDAP = autoGlobe;
        var titleArray = this.functionRegistry.fileList;
        // for (var key in globalThis) {
        //   if (typeof globalThis[key] == "function") {
        //     titleArray.push(key);
        //   }
        // }

        var arrData = this.functionRegistry.customOrder;
        var numLen = [
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
          21, 22, 23, 24, 25,
        ]; // Assuming numVarRnd isn't global yet or needs handling
        var rndNumLen = numLen[Math.floor(Math.random() * numLen.length)]; // Pick a random index

        var targetLetter = arrData[rndNumLen]; // The letter we're looking for functions starting with

        var freqArray = [];
        // Correct way to filter or iterate and build freqArray
        for (let i = 0; i < titleArray.length; i++) {
          const funcName = titleArray[i];
          if (funcName[0] && funcName[0].toLowerCase() === targetLetter) {
            if (freqArray.indexOf(funcName) === -1) {
              // Check if not already added
              freqArray.push(funcName);
            }
          }
        }
        return freqArray;
      };
      // this.arrD = (function () {
      //     // console.log(JSON.stringify(this["start"]) + "\n" + arguments.callee.name + "\n!numIndex = " + !numIndex)
      //     var titleArray = [];
      //     for (var key in globalThis) {
      //       // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nkey: " +  uniqueKey[key]["title"] + "\nelapsedTime: " + elapsedTime)
      //       if (typeof globalThis[key] == "function") {
      //         titleArray.push(key)}};
      //     var arrData = ["e","t","a","o","n","r","i","s","h","d","l","f","c","m","u","g","y","p","w","b","v","k","x","j","q","z"];
      //     var numLen = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,numVarRnd]
      //     var rndNumLen = numLen[Math.floor(Math.random() * (Math.floor(numLen.length)))]
      //     var freqArray = []
      //     var i = 0
      //     var l = arrData.length
      //     for (i,l;i<l;i++) {
      //         titleArray.sort((a,b) => {
      //           // return console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nsort: " +  a + " OR " + b + "\nelapsedTime: " + elapsedTime)
      //           if (a[0].toLowerCase() === arrData[rndNumLen || i]){
      //             if (freqArray.indexOf(a) > -1 ) {
      //               return
      //           }else{freqArray.push(a)}}} )
      //     }
      //     // console.log(freqArray)
      //     return freqArray
      // })();
      this.arrDRnd = function () {
        var titleArray = this.functionRegistry.fileList;
        // for (var key in globalThis) {
        //   if (typeof globalThis[key] == "function") {
        //     titleArray.push(key);
        //   }
        // }

        var arrData = this.functionRegistry.customOrder;
        var numLen = [
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
          21, 22, 23, 24, 25,
        ]; // Assuming numVarRnd isn't global yet or needs handling
        var rndNumLen = numLen[Math.floor(Math.random() * numLen.length)]; // Pick a random index

        var targetLetter = arrData[rndNumLen]; // The letter we're looking for functions starting with

        var freqArray = [];
        // Correct way to filter or iterate and build freqArray
        for (let i = 0; i < titleArray.length; i++) {
          const funcName = titleArray[i];
          if (funcName[0] && funcName[0].toLowerCase() === targetLetter) {
            if (freqArray.indexOf(funcName) === -1) {
              // Check if not already added
              freqArray.push(funcName);
            }
          }
        }
        return freqArray;
      };

      // const arrDRnd = (function () {
      //     // console.log(JSON.stringify(this["start"]) + "\n" + arguments.callee.name + "\n!numIndex = " + !numIndex)
      //     var titleArray = [];
      //     for (var key in globalThis) {
      //       // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nkey: " +  uniqueKey[key]["title"] + "\nelapsedTime: " + elapsedTime)
      //       if (typeof globalThis[key] == "function") {
      //         titleArray.push(key)}};
      //     var arrData = ["e","t","a","o","n","r","i","s","h","d","l","f","c","m","u","g","y","p","w","b","v","k","x","j","q","z"];
      //     var numLen = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,numVarRnd]
      //     var rndNumLen = numLen[Math.floor(Math.random() * (Math.floor(numLen.length)))]
      //     var freqArray = []
      //     var i = 0
      //     var l = arrData.length
      //     for (i,l;i<l;i++) {
      //         titleArray.sort((a,b) => {
      //           // return console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nsort: " +  a + " OR " + b + "\nelapsedTime: " + elapsedTime)
      //           if (a[0].toLowerCase() === arrData[rndNumLen || i]){
      //             if (freqArray.indexOf(a) > -1 ) {
      //               return
      //           }else{freqArray.push(a)}}} )
      //     }
      //     // console.log(freqArray)
      //     return freqArray
      // })();
      this.searchString = function () {
        console.log(
          formatTime(this.functionRegistry.time) +
            "\nBoilerplate TypeScript line 857\nsearchString()",
        );
        var arrDRnd = this.functionRegistry.getFileList();
        var arrD = this.functionRegistry.getFileList();
        var newArr = [];
        var i = 0 || 0;
        var l = 6 || 1;
        // console.log(arrDRnd.sort((a, b) => a - b))
        // console.log(arrData.sort((a, b) => a - b))
        if (arrDRnd && typeof arrD === "undefined") {
          for (i, l; i < l; i++) {
            var elaspeTime = new Date() - this.functionRegistry.time;
            // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\ntypeof arrDRnd: " +  typeof arrDRnd + "\nelaspeTime: " + elaspeTime)
            if (typeof arrDRnd !== "undefined" && typeof arrDRnd !== "string") {
              var myImportData = arrDRnd.sort((a, b) => a - b)[
                Math.floor(Math.random() * arrDRnd.length)
              ];
              newArr.push(myImportData);
              var elaspeTime = this.functionRegistry.time;
              // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nmyImportData: " +  myImportData + "\nelaspeTime: " + elaspeTime)
            } else if (
              typeof arrDRnd !== "undefined" &&
              typeof arrDRnd === "string"
            ) {
              var myImportData = [arrDRnd].sort((a, b) => {
                let pA = this.functionRegistry.freqPriority.get(a);
                let pB = this.functionRegistry.freqPriority.get(b);
                return pA - pB;
              })[Math.floor(Math.random() * [arrDRnd].length)];
              newArr.push(myImportData);
              var elaspeTime = this.functionRegistry.time;
              // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nmyImportData: " +  myImportData + "\nelaspeTime: " + elaspeTime)
            }
          }
        } else if (typeof arrD !== "undefined") {
          for (i, l; i < l; i++) {
            var myArrData = arrD.sort((a, b) => {
              let pA = this.functionRegistry.freqPriority.get(a);
              let pB = this.functionRegistry.freqPriority.get(b);
              return pA - pB;
            })[Math.floor(Math.random() * arrD.length)];
            newArr.push(myArrData);
            var elaspeTime = this.functionRegistry.time;
            // console.log("that function: " + arguments.callee.caller.name + "\nthis function: " + arguments.callee.name + "\nmyArrData: " + myArrData + "\nelaspeTime: " + elaspeTime)
          }
        }
        // console.log("boilerplate TypeScript: line 455");
        // console.log(
        //   "randomSubstance: \n( \0: " +
        //     0 +
        //     "\nLoop Length: " +
        //     6 +
        //     "\nImported Data: " +
        //     arrDRnd +
        //     "\nArray Data: " +
        //     arrD +
        //     "\nTime: " +
        //     this.functionRegistry.time +
        //     " )",
        // );
        if (newArr) {
          var sortNewArr = newArr.sort((a, b) => {
            let pA = this.functionRegistry.freqPriority.get(a);
            let pB = this.functionRegistry.freqPriority.get(b);
            return pA - pB;
          })[Math.floor(Math.random() * newArr.length)];
          // return console.log({myNewArr: sortNewArr});
          return { myNewArr: sortNewArr };
          console.log();
        }
      };

      // result = gsFParams().find((rndS) => {
      //       return rndS.name === searchString;
      //     });
      // varA = result.name.apply(result.parameters) || result.name();
      // e = objectOfS(
      //       ["parameter"],
      //       [
      //         [
      //           ["func", result.name],
      //           ["args", JSON.stringify(result.parameters)],
      //           ["action", "getData"],
      //           ["file", "uiAccess"],
      //         ],
      //       ],
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000),
      //     );
      // globalThis.rndE = objectOfS(
      //       ["parameter"],
      //       [
      //         [
      //           ["func", "mis"],
      //           ["args", [result.name, ...result.parameters]],
      //         ],
      //       ],
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000),
      //     );
      // globalThis.funcUno = rndE.parameter["func"];
      // globalThis.funcDos = rndE.parameter["args"];
      // globalThis.payLoad = globalThis[funcUno].apply(this, funcDos);
      // globalThis.data = {
      //       message: payLoad,
      //       timestamp: new Date(),
      //     };
      // globalThis.func = result;
      //   //   autoGlobe.searchString = substanceVegas(
      //   //     0,
      //   //     [
      //   //       objectOfS(
      //   //         ["parameter"],
      //   //         [[["func", result]]],
      //   //         Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000),
      //   //       ).parameter["func"],
      //   //     ].toString().length,
      //   //     [
      //   //       objectOfS(
      //   //         ["parameter"],
      //   //         [[["func", result]]],
      //   //         Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000),
      //   //       ).parameter["func"],
      //   //     ]
      //   //       .toString()
      //   //       .split(""),
      //   //   ).substWord;
      // globalThis.folder = allFolders[numVarRnd]
      // globalThis.url = (function () {
      //   console.log(
      //     Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //       "\n" +
      //       arguments.callee.name +
      //       "\n!" +
      //       file +
      //       ", = " +
      //       !file,
      //   );
      //   var fileFiller = function (folder) {
      //     console.log(
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //         "\n" +
      //         arguments.callee.name +
      //         ":\n" +
      //         folder,
      //     );
      //     var filesObj;
      //     while (!filesObj == true) {
      //       filesObj = fileMatchManager(folder);
      //     }
      //     console.log(
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //         "\n" +
      //         arguments.callee.name +
      //         ":\nfilesObj.length: " +
      //         filesObj.length,
      //     );
      //     var glFiles = [];
      //     for (var key in filesObj) {
      //       glFiles.push(filesObj[key]);
      //     }
      //     var glMov = glFiles[Math.floor(Math.random() * Math.floor(glFiles.length))];
      //     var obMov =
      //       filesObj[Math.floor(Math.random() * Math.floor(filesObj.length))];
      //     console.log(
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //         "\n" +
      //         arguments.callee.name +
      //         ":\nglFiles.length: " +
      //         glFiles.length,
      //     );
      //     if (file) {
      //       if (
      //         (glFiles
      //           .join("")
      //           .toLowerCase()
      //           .indexOf([file].join("").toLowerCase()) === -1 &&
      //           glFiles.length > 0) ||
      //         (filesObj
      //           .join("")
      //           .toLowerCase()
      //           .indexOf([file].join("").toLowerCase()) === -1 &&
      //           filesObj.length >= 1)
      //       ) {
      //         console.log(
      //           Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //             "\n" +
      //             arguments.callee.name +
      //             ":\nMoving file = " +
      //             file +
      //             " to file = " +
      //             glMov || obMov,
      //         );
      //         file = glMov || obMov;
      //       } else {
      //         return;
      //       }
      //     } else {
      //       console.log(
      //         Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //           "\n" +
      //           arguments.callee.name +
      //           ":\nfile = " +
      //           glMov || obMov,
      //       );
      //       var file = glMov || obMov;
      //     }
      //     return file;
      //   };
      //   var foldersObj;
      //   var file;
      //   while (!file) {
      //     if (typeof folder === "undefined" || folder === null) {
      //       foldersObj = folderManager();
      //       var glFolders = [];
      //       for (var key in foldersObj) {
      //         glFolders.push(foldersObj[key]);
      //       }
      //       console.log(
      //         Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //           "\n" +
      //           arguments.callee.name +
      //           ":\nglFolders/folderManager().length: " +
      //           glFolders.length,
      //       );
      //       // if (glFolders.indexOf(folder) === -1) {folder} || glFolders.indexOf(folder) === -1}
      //       var folder =
      //         glFolders[Math.floor(Math.random() * Math.floor(glFolders.length))];
      //       file = fileFiller(folder);
      //     } else {
      //       foldersObj = folderManager(folder);
      //       var folder =
      //         foldersObj[Math.floor(Math.random() * Math.floor(foldersObj.length))];
      //       console.log(
      //         Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //           "\n" +
      //           arguments.callee.name +
      //           ":\nfoldersObj/folderManager(" +
      //           folder +
      //           ").length: " +
      //           foldersObj.length,
      //       );
      //       file = fileFiller(folder);
      //     }
      //   }
      //   //  || glFolders.indexOf(folder) !== -1
      //   if (
      //     typeof folder !== "undefined" ||
      //     folder === null ||
      //     [folder].join("").length > 0
      //   ) {
      //     console.log(
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //         "\n" +
      //         arguments.callee.name +
      //         ":\nfolder: " +
      //         folder,
      //     );
      //     var eFolder = DriveApp.getFoldersByName([folder].toString()).next();
      //   } else {
      //     var eFolder = DriveApp;
      //   }
      //   var dataTree = [];
      //   if (
      //     typeof file !== "undefined" ||
      //     file !== null ||
      //     [file].join("").length > 0 ||
      //     glFiles.indexOf(file) !== -1
      //   ) {
      //     console.log(
      //       Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //         "\n" +
      //         arguments.callee.name +
      //         ":\nfile: " +
      //         file,
      //     );
      //     var folderFile = eFolder.getFilesByName(file);
      //     while (folderFile.hasNext()) {
      //       var myFile = folderFile.next();
      //       // var currentFileUrl = myFile.getUrl();
      //       dataTree.push({ name: myFile.getName(), url: myFile.getUrl() });
      //     }
      //     if (dataTree.length === 0) {
      //       var driveFile = DriveApp.getFilesByName(file);
      //       while (driveFile.hasNext()) {
      //         var myDriveFile = driveFile.next();
      //         // var currentDriveFileUrl = {};
      //         // currentDriveFileUrl.name = ;
      //         // currentDriveFileUrl.url = ;
      //         dataTree.push({
      //           name: myDriveFile.getName(),
      //           url: myDriveFile.getUrl(),
      //         });
      //       }
      //     }
      //   } else {
      //     var folderFile = eFolder;
      //     return folderFile;
      //   }
      //   console.log(
      //     Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //       "\n" +
      //       arguments.callee.name +
      //       ":\n" +
      //       dataTree,
      //   );
      //   var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
      //   var filedMain = dataTree[rndFiledMain];
      //   console.log(
      //     Math.floor((maxTime - (new Date() % (1000 * 60))) / 1000) +
      //       "\n" +
      //       arguments.callee.name +
      //       ":\n" +
      //       filedMain,
      //   );
      //   return filedMain;
      // })().url;
      // globalThis.object = JSON.stringify({});
      // globalThis.rndPage =
      //       htmlArray[
      //         Math.floor(Math.random() * Math.floor(htmlArray.length))
      //       ];
      // globalThis.file = rndPage;
      // globalThis.folderX = allFolders[numVarRnd];
      // globalThis.folderRoot = DriveApp.getFoldersByName(folderX);
      // globalThis.fileXName = "undefined";
      //     if (folderRoot.hasNext) {
      //       var fileBulk = folderRoot.next().getFiles();
      //       const fileNames = [];
      //       if (fileBulk.hasNext()) {
      //         while (fileBulk.hasNext()) {
      //           var fileUrl = fileBulk.next();
      //           fileNames.push(fileUrl.getName());
      //         }
      //         if (fileNames.length > 0) {
      //           fileXName =
      //             fileNames[Math.floor(Math.random() * fileNames.length)];
      //         }
      //       }
      //     }
      // globalThis.fileX = fileXName;
      // globalThis.folderX = allFolders[numVarRnd];
      // globalThis.numIndex = numVarRnd;
      // globalThis.infinitum = numVarRnd;
      // globalThis.rndItemIndex = Math.floor(Math.random() * (Math.floor(uniqueItemArray.length)))
      // globalThis.itemName = uniqueItemArray[rndItemIndex].Description;
      // globalThis.rndItemIndex = Math.floor(Math.random() * (Math.floor(uniqueCoArray.length)));
      // globalThis.tiParam = uniqueCoArray[rndItemIndex]["title"]
      // globalThis.tunPlay = tiParam;
      // globalThis.rndKey = tiParam;
      // globalThis.search = tiParam;
      // globalThis.stringArray = appSort(numVarRnd);
      // globalThis.rawVar = mis("VVar")
      // globalThis.argsObject = rawVar.app["myVar"];
      // globalThis.missingParams.push(declaredParamName);
      // if (missingParams.length === 0) {
      //   result.parameters = resolvedArgs;
      // } else {
      //   allErrors[result] =
      //     `Error: Missing parameters for ${result}: ${missingParams.join(", ")}`;
      //   console.error(allErrors[result]);
      //   console.log(allErrors[result]);
      // }
      // console.log("Resolved arguments:", args);
      // console.log("Resolved parameters Array:", resolvedArgs);
      // resCount++
      // globalThis.errorKeys = Object.keys(allErrors);
      // if (errorKeys.length > 0) {
      //   allErrors;
      // }
      // console.log("No function parameters found for:", searchString);
      // result.parameters

      this.resolveFunctionArgs = function(funcName, providedArgs = {}) {
        let resFAP = autoGlobe;
        const funcParamsInfo = this.functionRegistry
          .getParamsList()
          .find((item) => item.name === funcName);
        if (!funcParamsInfo) {
          Logger.log(`Function "${funcName}" not found in registry.`);
          return null;
        }

        const declaredParams = funcParamsInfo.parameters;
        const resolvedArgs = [];
        const providedArgsArray = Array.isArray(providedArgs)
          ? providedArgs
          : Object.values(providedArgs);
        const argMap = Array.isArray(providedArgs) ? {} : providedArgs;

        declaredParams.forEach((paramName) => {
          if (argMap.hasOwnProperty(paramName)) {
            resolvedArgs.push(argMap[paramName]);
          } else if (providedArgsArray.length > resolvedArgs.length) {
            resolvedArgs.push(providedArgsArray[resolvedArgs.length]);
          } else if (globalThis[paramName] !== undefined) {
            resolvedArgs.push(globalThis[paramName]); // Use your pre-defined global
          } else {
            Logger.log(
              `Warning: Parameter "${paramName}" for function "${funcName}" is missing and no suitable global variable found.`,
            );
            resolvedArgs.push(undefined); // Or handle as missing
          }
        });
        return resolvedArgs;
      }

      // Example usage (assuming your global variables are already declared as you've shown)
      this.myGVFunction = function(
        e,
        time,
        data,
        func,
        searchString,
        varA,
        url,
        object,
        file,
        fileX,
        folderX,
        folder,
        numIndex,
        infinitum,
        itemName,
        tunPlay,
        rndKey,
        search,
        stringArray,
        argsObject,
      ) {
        Logger.log(
          `e: ${e}, time: ${time}, data: ${data}, func: ${func}, searchString: ${searchString}, varA: ${varA}, url: ${url}, object: ${object}, file: ${file}, fileX: ${fileX}, folderX: ${folderX}, folder: ${folder}, numIndex: ${numIndex}, infinitum: ${infinitum}, itemName: ${itemName}, tunPlay: ${tunPlay}, rndKey: ${rndKey}, search: ${search}, stringArray: ${stringArray}, argsObject: ${argsObject}`,
        );
      }

      this.gMain = function() {
        let gmAP = autoGlobe;
        // this.functionRegistry.initialize();

        // Example call where missing parameters will be populated from your globals
        const args = this.resolveFunctionArgs("myGVFunction", {});
        if (args) {
          this.myGVFunction(...args);
        }
        this.myGVFunction("explicit e", 123); // Overrides globals for e and time
      }
    }
  };

  class IsTruthy extends AutoParams {
    constructor (t) {
      console.log("Hello from IsTruthy");
      super();
      this.t = t;
      if (
        typeof this.t === null ||
        this.t === null ||
        typeof this.t === "undefined" ||
        this.t === "undefined" ||
        typeof this.t === false ||
        this.t === false ||
        this.t === 0 ||
        this.t.length === 0 ||
        this.t === ""
      ) {
        this.t = false;
      } else {
        this.t = true;
      }
    }
    trueVfalse (t) {
      if (t == null || typeof t === "undefined" || t == false) {
        return false;
      } 
      else {
        if (typeof t === "object") {
          if (!Array.isArray(t)) {
            let objTmp = Object.keys(t);
            if (objTmp && objTmp?.length === 0) {
              return false;
            }
            else {
              if (objTmp && objTmp?.length > 0) {
                return true;
              }
            }
          }
          else {
            if (Array.isArray(t)) {
              if (t.length === 0) {
                return false;
              }
              else {
                if (t.length > 0) {
                  return true;
                }
              }
            }
          }
        }
        else {
          if (typeof t === "string") {
            if (String(t).length === 0 || String(t) === "undefined") {
              return false;
            }
            else {
              if (String(t).length > 0 || String(t) !== "undefined") {
                return true;
              }
            }
          }
          else {
            return true;
          }
        }
      }
    };
    res() {
      return this.t;
    }
  };

  class IsMapped extends IsTruthy {
    constructor (t, v) {
      console.log("Hello from IsMapped");
      super(t, v);
      this.t = t;
      this.v = v;
      this.mapKeys = {};
      for (let key in this.t) {
        this.mapKeys[key] = this?.v || typeof this?.t[key] || false;
      }
    }
    static mapout (t, v) {
      var mapKeys = {};
      for (var key in t) {
        mapKeys[key] = v || typeof t[key];
      }
      return mapKeys;
    };
    res() {
      return this.mapKeys;
    }
  };

  class GetDomains extends IsMapped {
    constructor(t, v) {
      super(t, v);
      this.functionRegistry.domainTree();
      this.domainSheetVals = this.functionRegistry.getDomainList();
      this.domainData = [];
      this.inValsKeys = Object.keys(this.domainSheetVals);
      this.inValsKeys.forEach((key) => {
        this.domainObj = this.domainSheetVals[key];
        this.domainTLD = this.domainObj["Domain"];
        this.domainData.push(this.domainTLD);
      });
    };
  }

  class ClassifyYIDs extends GetDomains {
    constructor(t, v) {
      super(t, v);
      this.functionRegistry.vidTree();
      this.vidSheetVals = this.functionRegistry.getVideoList();
      this.vidData = [];
      this.vidVals = Object.values(this.vidSheetVals);
      this.vidVals.forEach((val) => {
        this.inValsKeys = Object.keys(val);
        this.inVVals = Object.values(val);
        this.inVVals.forEach((inV) => {
          this.truInv = this.trueVfalse(inV);
          if (this.truInv) {
            this.vidData.push(inV);
          }
        });
      });
    }
  }
  // let funcReg = new AutoParams();
  // let dotBubble = new GetDomains()
  let inetGet =  new ClassifyYIDs(t, v)
  return inetGet;
}

function testFreqP() {
  let reSorted = autoGlobe.functionRegistry.paramsSort()
  return reSorted;
}

function htmlFreqP() {
  let htmlList = autoGlobe.functionRegistry.getHtmlList();
  return htmlList;
}

// class RandomArray extends AutoParams {
//   constructor() {
//     super();
//     let titleArray = projectP;
//     let arrData = Object.keys(globalThis);
//     let numLen = [
//       0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
//       21, 22, 23, 24, 25,
//     ]; // Assuming numVarRnd isn't global yet or needs handling
//     var rndNumLen = numLen[Math.floor(Math.random() * numLen.length)]; // Pick a random index

//     var targetLetter = arrData[rndNumLen]; // The letter we're looking for functions starting with

//     var freqArray = [];
//     // Correct way to filter or iterate and build freqArray
//     for (let i = 0; i < titleArray.fileList.length; i++) {
//       const funcName = titleArray.fileList[i];
//       if (funcName[0] && funcName[0].toLowerCase() === targetLetter) {
//         if (freqArray.indexOf(funcName) === -1) {
//           // Check if not already added
//           freqArray.push(funcName);
//         }
//       }
//     }
//     this.freqArray = freqArray
//   }
// }
// // let rndArrayP = new RandomArray();

// class ResolveParameters extends RandomArray {
//   constructor(func, someArgs) {
//     console.log("Hello from ResolveParameters");
//     super();
//     this.func = func;
//     this.someArgs = someArgs;
//     console.log(
//       "boilerplate TypeScript: line 1527\nResolveParams(func: " +
//         this.func +
//         ", someArgs: " +
//         this.someArgs +
//         ") ",
//     );
//     this.trueFunc = autoGlobe.trueVfalse(this.func);
//     this.trueSomeArgs = autoGlobe.trueVfalse(this.someArgs);
//     this.funcUno = this.trueFunc
//       ? decodeURIComponent(this.func)
//       : Array("rndCoin");
//     this.funcDos = this.trueSomeArgs ? decodeURIComponent(this.someArgs) : this.trueSomeArgs;
//     this.numVarRnd = Math.floor(Math.random() * this.funcUno.length);
//     this.arrDRnd = null;
//     if (this.funcUno || this.funcDos) {
//       this.argsX = [];
//       this.content = [];
//       this.arrUno = Array.isArray(this.func);
//       this.arrDos = autoGlobe.trueVfalse(this.someArgs);
//       if (this.arrUno && this.arrDos) {
//         this.keys = this.func.concat(this.someArgs);
//       } 
//       else {
//         if (this.arrUno && !this.arrDos) {
//           this.keys = this.func;
//         }
//         else {
//           if (!this.arrUno && this.arrDos && this.trueFunc) {
//             this.keys = [this.func].concat(this.someArgs);
//           } 
//           else {
//             if (!this.arrUno && !this.arrDos && this.trueFunc) {
//               this.keys = [this.func];
//             }
//             else {
//               if (!this.arrUno && !this.arrDos && !this.trueFunc) {
//                 this.keys = [this.funcUno[this.numVarRnd]];
//               }
//             }
//           }
//         }
//       }
//       this.keys.forEach((pro) => {
//         this.keyPro
//         if (typeof pro === "object" || Array.isArray(pro)) {
//           this.keyPro = pro;
//           console.log("this.keyPro = " + this.keyPro);
//         }
//         else {
//           this.keyPro = [pro];
//           console.log("this.[keyPro] = " + this.keyPro);
//         }
//         this.keyProParams;
//         this.realItem;
//         this.keysArrArr = autoGlobe.trueVfalse(Array.isArray(pro));
//         if (this.keysArrArr) {
//           this.funcLimit = [];
//           this.paramLimit = [];
//           pro.forEach((subParam, proIndex) => {
//             this.realItem = autoGlobe.trueVfalse(subParam);
//             if (this.realItem) {
//               this.keyProParams;
//               if (typeof subParam === "object" || Array.isArray(subParam)) {
//                 this.keyProParams = new RelatedFunctions(subParam[proIndex]);
//               }
//               else {
//                 this.keyProParams = new RelatedFunctions(subParam);
//               }
//               if (this.keyProParams.funFirst >= 0) {
//                 this.funcLimit.push(this.funcUno[this.keyProParams.funFirst]);
//               } 
//               else {
//                 if (typeof subParam === "object") {
//                   this.paramLimit.push(subParam);
//                 } 
//                 else {
//                   if (Array.isArray(subParam)) {
//                     this.paramLimit.push(subParam[proIndex]);
//                   }
//                   else {
//                     this.paramLimit.push(subParam);
//                   }
//                 }
//               }
//             }
//           });
//           if (this.funcLimit.length > 0) {
//             this.argsX.push(this.funcLimit);
//           }
//           if (this.paramLimit.length > 0) {
//             this.content.push(this.paramLimit);
//           }
//         } 
//         else {
//           this.realItem = autoGlobe.trueVfalse(pro);
//           if (this.realItem) {
//             for (var key in this.keyPro) {
//               this.keyProParams = null;
//               if (typeof pro === "object" || Array.isArray(pro)) {
//                 this.keyProParams = new RelatedFunctions(pro[key]);
//                 console.log("keyProParams = " + JSON.stringify(this.keyProParams.funFirst));
//               }
//               else {
//                 this.keyProParams = new RelatedFunctions(pro);
//                 console.log("keyProParams = " + JSON.stringify(this.keyProParams.funFirst));
//               }
//               if (this.keyProParams.funFirst >= 0) {
//                 this.argsX.push(this.funcUno[this.keyProParams.funFirst]);
//                 console.log("this.funcUno[this.keyProParams.funFirst] = " + this.funcUno[this.keyProParams.funFirst])
//               } else {
//                 if (typeof pro === "object" || Array.isArray(pro)) {
//                   this.content.push(pro[key]);
//                 }
//                 else {
//                   this.content.push(pro);
//                 }
//               }
//             }
//           }
//         }
//       });
//       if (this.argsX && this.argsX.length > 0) {
//         this.allErrors = {};
//         this.allResolutions = {};
//         this.funcString = globalThis[this.funcUno[this.numVarRnd]]?.toString();
//         this.fParams = this.funcString
//           ?.substring(this.funcString?.indexOf("(") + 1, this.funcString?.indexOf(")"))
//           ?.split(",")
//           ?.map((param) => param?.trim())
//           ?.filter((param) => param !== "");; //gsFParams();
//         this.truDos = autoGlobe.trueVfalse(this.fParams)
//         this.resCount = 0;
//         this.argsX.forEach((result, argsXIndex) => {
//           console.log("argsX result " + this.resCount + ": " + result);
//           this.truUno = autoGlobe.trueVfalse(result);
//           this.args = {};
//           this.resolvedArgs = [];
//           this.missingParams = [];
//           this.contentLimit = this.content[argsXIndex];
//           this.searchResult = this.fParams 
//           //this.fParams.find((rndS) => {
//             // return rndS.name === result;
//           // });
//           this.orderedContent = [];
//           if (
//             this.searchResult &&
//             this.searchResult !== "undefined" &&
//             this.searchResult !== null &&
//             this.searchResult.parameters
//           ) {
//             this.declaredParams = this.searchResult.parameters;
//             if (this.contentLimit?.length > 0) {
//               console.log(
//                 "Current content: " +
//                   this.contentLimit +
//                   "\nDeclared parameters: " +
//                   this.declaredParams,
//               );
//             }
//             this.contentMap = {};
//             this.realItem;
//             this.declaredParams.forEach((declaredParam, declaredParamIndex) => {
//               this.declaredParamArrArr = autoGlobe.trueVfalse(Array.isArray(declaredParam));
//               if (this.declaredParamArrArr) {
//                 this.paramLimit = 0;
//                 declaredParam.forEach((subParam, subParamIndex) => {
//                   this.contentLimit.forEach((item, currentDeclaredIndex) => {
//                     this.realItem = autoGlobe.trueVfalse(subItem);
//                     if (this.realItem) {
//                       this.currentDeclared = this.contentMap[declaredParam];
//                       this.currentSub = subItem;
//                       this.currentDeclared = this.currentSub;
//                       this.paramLimit++;
//                       if (this.contentMap.length === this.declaredParams.length) {
//                         return;
//                       }
//                     }
//                   });
//                 });
//               } 
//               else {
//                 if (Array.isArray(this.contentLimit)) {
//                   this.contentLimit.forEach((item, contentLimitIndex) => {
//                     this.contentLimitArrArr = autoGlobe.trueVfalse(Array.isArray(item));
//                     if (this.contentLimitArrArr) {
//                       item.forEach((subItem, mapItemIndex) => {
//                         this.realItem = autoGlobe.trueVfalse(subItem);
//                         if (this.realItem) {
//                           this.paramDKey = this.declaredParams[mapItemIndex];
//                           if (!this.contentMap[paramDKey]) {
//                             this.contentMap[this.paramDKey] = subItem;
//                           }
//                           // if (this.contentMap[this.paramDKey] === subItem) {
//                           //   return;
//                           // }
//                         }
//                       });
//                     } 
//                     else {
//                       this.realItem = autoGlobe.trueVfalse(item);
//                       if (this.realItem) {
//                         this.paramDKey = this.declaredParams[contentLimitIndex];
//                         if (!this.contentMap[this.paramDKey]) {
//                           this.contentMap[this.paramDKey] = item;
//                         }
//                         // if (this.contentMap[this.paramDKey] === item) {
//                         //   return;
//                         // }
//                       }
//                     }
//                   });
//                 } 
//                 else {
//                   this.contentArrArr = autoGlobe.trueVfalse(Array.isArray(this.contentLimit));
//                   if (this.contentArrArr) {
//                   } 
//                   else {
//                     this.realItem = autoGlobe.trueVfalse(this.contentLimit);
//                     if (this.realItem) {
//                       for (var key in this.declaredParams) {
//                         this.paramDKey = this.declaredParams[key];
//                         if (!this.contentMap[paramDKey]) {
//                           this.contentMap[this.paramDKey] = this.contentLimit;
//                         }
//                         // if (this.contentMap[paramDKey] === this.contentLimit) {
//                         //   return;
//                         // }
//                       }
//                     }
//                   }
//                 }
//               }
//             });
//             this.declaredParams.forEach((paramName) => {
//               if (this.contentMap.hasOwnProperty(paramName)) {
//                 this.orderedContent.push(this.contentMap[paramName]);
//               } else {
//                 this.orderedContent.push(null);
//               }
//             });
//           }
//           if (this.orderedContent.length > 0) {
//             if (this.missingParams.length === 0) {
//               // orderedContent = resolvedArgs;
//               this.allResolutions[result] = this.resolvedArgs;
//               // console.error(allErrors[result]);
//               console.log(this.allResolutions[result]);
//             } 
//             else {
//               this.allErrors[result] =
//                 `Error: Missing parameters for ${result}: ${this.missingParams.join(", ")}`;
//               console.error(this.allErrors[result]);
//               console.log(this.allErrors[result]);
//             }
//           }
//           if (Object.keys(this.args).length > 0) {
//             console.log("Resolved arguments:", this.args);
//           }
//           if (this.resolvedArgs.length > 0) {
//             console.log("Resolved parameters Array:", this.resolvedArgs);
//           }
//           this.resCount++;
//           // this.result = this.resolvedArgs
//         })
//         let errorKeys = Object.keys(this.allErrors);
//         // if (errorKeys.length > 0) {
//         //   return allErrors;
//         // }
//       }
//       else {
//         console.log("No matching function found for:", this.func);
//       }
//     }
//   }
//   resParams() {
//   }
// };
// // let autoP = new ResolveParameters();

// class Presidential extends ResolveParameters {
//   constructor() {
//     console.log("Hello from Presidential");
//     super();
//   }
//   spirit() {
//     this.timeLeft = formatTime(autoGlobe.functionRegistry.timeLeftToExecute);
//     console.log(`You have ${this.timeLeft} left to convert. Tick Tock, time is wasting`);
//   }
// };

// class IsTypeScript extends Presidential {
//   constructor(typePassedIn) {
//     console.log("Hello from IsTypeScript");
//     super(typePassedIn);
//     this.typePassedIn = typePassedIn
//   }
//   passedType() {
//     var mapTypes = {};
//     for (var key in this.typePassedIn) {
//       mapTypes[key] = this.typePassedIn[key];
//     }
//     return mapTypes;
//   };
//   res() {
//     return this.mTypes()
//   }
// };

// class IsPropertyOf extends IsTypeScript {
//   constructor (t) {
//     console.log("Hello from IsPropertyOf");
//     super(t);
//     this.t = t;
//   }
//   propIt () {
//     let propertyList = IsMapped.mapout(t);
//     return propertyList;
//   };
//   res() {
//     return this.propList;
//   }
// };

// class IsKeyOf extends IsPropertyOf {
//   constructor (t) {
//     console.log("Hello from IsKeyOf");
//     super(t);
//     this.t = t;
//   }
//   keyIt () {
//     var keyList = {}; //Object.keys(t);
//     for (var key in this.t) {
//       keyList[key] = key;
//     }
//     return keyList;
//   };
//   res() {
//     return this.keyOf;
//   }
// };

// class Script{};
// // Script.prototype. = function () {
// // };
function projectP() {
  class ProjectFUnctionNames {
    constructor() {
      this.fileList = [];
      this.paramsList = [];
        for (const key in globalThis) {
          if (typeof globalThis[key] == "function") {
            this.fileList.push(key);
            try {
              const funcString = globalThis[key].toString();
              const params = funcString
                .substring(funcString.indexOf("(") + 1, funcString.indexOf(")"))
                .split(",")
                .map((param) => param.trim())
                .filter((param) => param !== "");
              this.paramsList.push({ name: key, parameters: params });
            } 
            catch (e) {
              Logger.log(`Error processing function: ${key}. Error: ${e}`);
              this.paramsList.push({
                name: key,
                parameters: ["(Unable to parse)"],
              });
            }
          }
        }
    }  
  }
  let funcsNames = new ProjectFUnctionNames();
  return funcsNames
}

// class IsValidKeys {
//   constructor(v) {
//     this.v = v
//   }
//   keysValid() {
//     let ivkAuto = autoGlobe;
//     var isExcludeValue = ivkAuto.omitIt(this.v, "1");
//     isExcludeValue = ivkAuto.omitIt(isExcludeValue.omitIt(), "2");
//     isExcludeValue = ivkAuto.omitIt(isExcludeValue.omitIt(), "3");
//     var isValueOfTypePassedIn = IsValidDoubleObject.validObject(isExcludeValue.omitIt());
//     if (isValueOfTypePassedIn) {
//       var isInferredTruthy = ivkAuto.trueVfalse(isValueOfTypePassedIn.validObject());
//       if (isInferredTruthy) {
//         return isValueOfTypePassedIn.validObject();
//       }
//     }
//   }
//   res() {
//     return this.vLidKey
//   }
// };

// class IsValidDoubleObject extends IsTruthy {
//   constructor(t) {
//     console.log("Hello from IsValidDoubleObject");
//     super(t);
//     this.t = t
//     for (let key in this.t) {
//       let tempV = this.t[key];
//       for (let tempVKey in tempV) {
//         let vKeyDouble = tempV[tempVKey];
//         let tempVDouble = [tempV[tempVKey]].sort((a,b) => {
//           let obj1 = a;
//           let obj2 = b;
//           if (obj1 === obj2) {
//             return
//           }
//         })
//       }
//       let tempDouble = [this.t[key]].sort((a,b) => {
//         let obj1 = a;
//         let obj2 = b;
//         if (obj1 === obj2) {
//           return
//         }
//       })
//       if (tempDouble) {
//         this.tempDouble = tempDouble
//       }
//     }
//     if (this.tempDouble && typeof this.tempDouble[0] !== typeof this.tempDouble[1]) {
//       this.tempDouble = this.t
//     }
//   }
//   static validObject(t) {
//     // var validKeys = IsMapped.mapout(t);
//     if (t) {
//       var validList = Object.values(t);
//       class Valid{
//         constructor(vList) {
//           this.vList = vList
//         }
//         static validateList(vList) {
//           for (let key in vList) {
//             let tempV = vList[key];
//             for (let tempVKey in tempV) {
//               let vKeyDouble = tempV[tempVKey];
//               let tempVDouble = [tempV[tempVKey]].sort((a,b) => {
//                 let obj1 = a;
//                 let obj2 = b;
//                 if (obj1 === obj2) {
//                   return
//                 }
//               })
//             }
//             let tempDouble = [vList[key]].sort((a,b) => {
//               let obj1 = a;
//               let obj2 = b;
//               if (obj1 === obj2) {
//                 return
//               }
//             })
//             if (tempDouble) {
//               return tempDouble
//             }
//           }
//           // let validObj1 = validList[0];
//           // let validObj2 = validList[1];
//         }
//       }
//       let myValiObj = Valid.validateList(t);
//       let tempValid = myValiObj
//       if (typeof tempValid[0] === typeof tempValid[1]) {
//         return tempValid
//       }
//       else {
//         return t
//       }
//     }
//   };
//   static objRes(t) {
//     if (t) {
//       let func = Object?.keys(t);
//       let args = Object?.values(t);
//     }
//     return doGet(t);
//   }
//   res() {
//     return this.t
//   }
// };

// class IsExclude extends IsMapped {
//   constructor (t, k) {
//     console.log("Hello from IsExclude");
//     super(t, k);
//     this.t = t;
//     this.k = k;
//   }
//   excludeIt () {
//     var keyList = Object.keys(this.t);
//     var excludeList = [];
//     Array.isArray(keyList)
//       ? keyList.forEach((e, i) => {
//           if (!e.includes(this.k)) {
//             excludeList.push(e);
//           }
//         })
//       : Array(keyList).forEach((e, i) => {
//           if (!e.includes(this.k)) {
//             excludeList.push(e);
//           }
//         });
//     return excludeList;
//   };
//   res() {
//     return this.exList;
//   }
// };

// class IsPick extends IsExclude {
//   constructor (t, k) {
//     console.log("Hello from IsPick");
//     super(t, k);
//     this.t = t;
//     this.k = k;
//   }
//   pickIt () {
//     var excludeList = this.excludeIt();
//     var valuesList = {};
//     for (var key in this.t) {
//       if (excludeList.includes(key)) {
//         valuesList[key] = this.t[key];
//       }
//     }
//     return valuesList;
//   };
//   res() {
//     return this.pipList;
//   }
// };

// class IsOmit extends IsPick {
//   constructor(t, k) {
//     console.log("Hello from IsOmit");
//     super(t, k);
//     this.t = t;
//     this.k = k;
//   }
//   omitIt() {
//     let valuesList = this.pickIt();
//     return valuesList;
//   };
//   res() {
//     return this.omList;
//   }
// };

function firstRun(funcUno, funcDos) {
  class RawFuncResult {
    constructor(funcUno, funcDos) {
      // super();
      this.funcUno = funcUno || "rndCoin";
      this.funcDos = funcDos || "";
      // this.globalThis = globalThis
      // console.log(this.globalThis)
      this.rawFuncResult = null;
      console.log("truUno and truDos\n" + [this.truUno, this.truDos]);

      // --- BEGIN Refactored payLoad processing ---

      try {
        this.objVal = this.truDos? this.funcDos?.toString(): false;
        console.log("objVal\n" + [this.objVal]);
        this.truVal = autoGlobe.trueVfalse(this.objVal);
        console.log("truVal\n" + [this.truVal]);
        this.rawUrlResult = null;
        this.isObjValUrl = null;
        if (this.truVal && this.objVal?.indexOf(",") === -1) {
          this.isObjValUrl = new ValidUrlResult(this.objVal);
          if (Array.isArray(this.isObjValUrl?.matches)) {
            this.rawUrlResult = autoGlobe.trueVfalse(this.isObjValUrl?.matches[0]);
          }
          else {
            this.rawUrlResult = autoGlobe.trueVfalse(this.isObjValUrl?.matches);
          }
          console.log("rawUrlResult = " + this.rawUrlResult, autoGlobe.executed++);
        }
        // executed++
        if (!this.rawUrlResult) {
          this.parsedFuncArgs = [];
          this.keyObject = null;
          if (typeof this.funcDos === "object" && this.funcDos !== null) {
            this.keyObject = Object.keys(this.funcDos);
            if (this.keyObject && this.keyObject.length > 0) {
              console.log("This execution is initiating JSON Parse on a(n) " , typeof this.funcDos);
              try {
                if (!this.objVal && !Array.isArray(this.funcDos)) {
                  try {
                    this.parsedFuncArgs = JSON.parse(this.funcDos);
                  }
                  catch (error) {
                    console.log("But, it is failing. \n", error.stack);
                  }
                } 
                else {
                  if (this.objVal && this.funcDos.length > 0) {
                    this.parsedFuncArgs = this.funcDos; // Treat as a single string argument if not valid JSON
                  }
                }
              } 
              catch (jsonError) {
                console.log("But, it is failing. \n" + jsonError.stack);
                if (this.objVal && this.funcDos.length > 0) {
                  this.parsedFuncArgs = this.funcDos; // Treat as a single string argument if not valid JSON
                }
              }
            }
          } 
          else {
            if (typeof this.funcDos !== "object" && this.truDos) {
              this.parsedFuncArgs = [this.funcDos]; // Treat as a single string argument if not valid JSON
            }
            else {
              this.parsedFuncArgs = this.funcDos; // Treat as a single string argument if not valid JSON
            }
          }
          console.log("Parsed funtion and arguments = " + [this.funcUno, this.parsedFuncArgs]);
          if ((this.funcUno && typeof globalThis[this.funcUno] === "function " && !this.funcDos) || (this.funcUno && typeof globalThis[this.funcUno] !== "function" && !this.funcDos)) {
            console.log("This execution is initiating without funcDos. funcUno is  " , this.funcUno);
            try {
              this.funcAFunc = crmT(this.funcUno);
              if (!this.funcAFunc === -1) {
                console.log(this.funcUno + "'s function index is = " + this.funcAFunc, autoGlobe.executed++);
                this.rawFuncResult = globalThis[this.funcUno]();
              }
            } 
            catch (error) {
              console.log("But, it is failing.");
            }
            console.log("rawFuncResult = " + this.rawFuncResult, autoGlobe.executed++);
          } 
          else {
            if (this.funcUno && typeof globalThis[this.funcUno] !== "function" && this.funcDos) { 
              console.log("This execution is initiating with funcDos. funcDos is  " , this.funcDos);
              try {
                this.rawFuncResult = new MisCreator(this.funcUno.concat(this.parsedFuncArgs)).argsObject;
              } 
              catch (error) {
                console.log("But, it is failing. " + this.funcUno.concat(this.parsedFuncArgs).join(""), error.stack);
              }
              console.log("rawFuncResult = " + this.rawFuncResult, autoGlobe.executed++);
            } 
            else { 
              if (!this.funcUno && this.funcDos) {
                console.log("This execution is initiating without funcUno.", !this.funcUno);
                if (typeof globalThis[this.funcDos] === "function") {
                  try {
                    this.rawFuncResult = globalThis[this.parsedFuncArgs]();
                  } 
                  catch (error) {
                    console.log("But, it is failing.");
                  }
                }
                else {
                  this.rawFuncResult = new MisCreator(this.parsedFuncArgs).argsObject;
                }
                console.log("rawFuncResult = " + this.rawFuncResult, autoGlobe.executed++);
              } 
              else {
                console.log(
                  "This execution is initiating with all parameters \n",
                    [this.funcUno, this.parsedFuncArgs]
                );
                try {
                  this.rawFuncResult = globalThis[this.funcUno].apply(this, this.parsedFuncArgs);
                } 
                catch (error) {
                  console.log("But, it is failing.");
                  // rawFuncResult = new MisCreator([funcUno, ...parsedFuncArgs]).argsObject;
                }
                console.log("rawFuncResult = " + this.rawFuncResult, autoGlobe.executed++);
              }
            }
          }
        }  
        else {
          this.rawFuncResult = this.isObjValUrl?.url;
          console.log("Happens everytime createFunctionResult returns the form url as the objects value", this.rawFuncResult);
        }
      }
      catch (error) {
        console.error(`Error during payload processing:`, error);
        this.appL = `Critical Error: ${error.stack}`;
      }
    }
  }
  let firstRes = new RawFuncResult(funcUno, funcDos);
  return firstRes;
}

function misCx(text) {
  class MisCreator {
    constructor(text, maxRetries = 3) {
      // super(text);
      console.log(
        "boilerplate Help: line 196\nMisCreator(text: " +
          text +
          ", maxRetries: " +
          maxRetries +
          ")\n ",
      );
      let executed = autoGlobe.executed;
      let validUrl = false;
      let supFunc = false;
      let truSup = false;
      let funcSup = false;
      let rndSup = false;
      let isError = false;
      let earlyReturn = false;
      let errorUrl = false;
      let form = false;
      let runChance = 0;
      let url = false;
      let argsObject = false;
      let fx = false;
      let payLoad = false;
      let htmlContent = false;
      let html = false;
      let formattedPayload = false;
      let payT = false;
      let values = false;
      let webAppObj = false;
      let response = false;
      let location = false;
      let htmlData = false;
      let supUrl = false;
      let retries = 0;
      let delay = 1000;
      let responseObj = false;
      let res = false;
      if (text?.indexOf(",") === -1) {
        if (text?.indexOf("http") === -1) {
          if (text?.indexOf(" ") === -1) {
            if (text?.indexOf(".") > -1) {
              text = "http://" + text
            }
          }
        }
        validUrl = vaURL(text).validatedResult;
        executed++;
      }
      if (!validUrl || (validUrl && !validUrl?.hostname)) {
        supFunc = misStC(text).argsObject;
        executed++;
        truSup = autoGlobe.trueVfalse(supFunc.func);
        executed++;
        if (truSup) {
          Logger.log("function - " + supFunc.func);
        }
        while (!supFunc.func) {
          truSup = autoGlobe.trueVfalse(supFunc.func);
          executed++;
          if (truSup) {
            Logger.log("function - " + supFunc.func);
          }
          funcSup = autoGlobe.functionRegistry.fileList;
          executed++;
          rndSup =
            funcSup[Math.floor(Math.random() * Math.floor(funcSup.length))];
          supFunc = misStC(rndSup).argsObject;
          executed++;
        }
        if (supFunc && typeof supFunc === "object") {
          for (var key in supFunc) {
            if (
              typeof supFunc[key] === "string" &&
              supFunc[key].startsWith("Error:")
            ) {
              isError = true;
            }
            break;
          }
          if (isError) {
            Logger.log("Error(s) from misSt:", supFunc);
            console.error("Error(s) from misSt:", supFunc);
            earlyReturn = "misSt returned errors: " + JSON.stringify(supFunc);
            errorUrl = text;
            form =
              classFiles(String(text).toUpperCase()).objTest ||
              formMaker(
                [text].join("").toUpperCase(),
                "misForms",
                autoGlobe.functionRegistry.time,
              );
            executed++;
            if (typeof form === "object") {
              // fileManager(coData.rndTitle, "forms")
              Logger.log(
                `Created new form: ${form.getTitle()} - ${form.getEditUrl()}`,
              );

              // --- Set Basic form Properties ---

              // Randomly decide to collect email or not
              form.setCollectEmail(Math.random() < 0.5);

              // Randomly decide to show progress bar for multi-section this.forms
              runChance = Math.random();
              if (runChance < 0.7) {
                form.setProgressBar(true);
              }

              // --- Add Sections and Questions ---

              form.addSectionHeaderItem().setTitle(earlyReturn);
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Your Name").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addDateItem().setTitle("Birth Date").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form
                  .addParagraphtTextItem()
                  .setTitle("Your Message")
                  .setRequired(true);
              }
              form.setConfirmationMessage("Thanks for your feedback !!");
              url = seoPastTime(text) || form.getPublishedUrl() || form;
            }
            console.log("Final app:", earlyReturn);
            argsObject = { index: url, app: earlyReturn, link: errorUrl };
          }
        }
        fx = supFunc?.func;
        payLoad = supFunc?.args;
        console.log("The 'e.parameter[args]' for url links, " + payLoad);
        console.log(
          "The 'e.parameter[args]' for url links after encoding, " +
            encodeURIComponent(payLoad),
        );
        executed++;
        // if (supFunc.func) {
        // if (supFunc.args) {
        //     html =
        //       HtmlService.createTemplate(`<!DOCTYPE html><html lang="en"><body><div><label><nav class="center"><a id="caller" href="<?= getUrl(ScriptApp) ?>?func=<?= nav ?>&args=<?= action ?>" target="_top">update<label id="spLab"><strong><?!= seoCapital(HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(url))).evaluate().getContent()) ?></strong></label><div id="contentPlayer"><iframe class="z-depth-5 card-panel deep-purple darken-1 scale-transition scale-out scale-in btn-large" src="<?= HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(url))).evaluate().getContent() ?>" id="eventRes01" class="menu-img grey darken-4 z-depth-5" style="width: 100%; height: "100%"; border: none;" allow="thislay" allow="encrypted-media" title="Dontime Life Website" frameborder="0" allowfullscreen ></iframe></div></a></nav></label></div><br /><input type="hidden" value="<?= getScriptUrl() ?>" id="breakUrl" /></body></html><script>var appUrl
        // = document.getElementById("breakUrl");</script>`);
        //     html.url =
        //       getScriptUrl().toString() + "?func=" + fx + "&args=" + payLoad;
        // html.nav = fx;
        // html.action = payLoad;
        //     return html.evaluate().getContent();
        // } else if (!supFunc.args) {
        // const fx = supFunc.func;
        //     html =
        //       HtmlService.createTemplate(`<!DOCTYPE html><html lang="en"><body><div><label><nav class="center"><a id="caller" href="<?= getUrl(ScriptApp) ?>?func=<?= nav ?>" target="_top">update<label id="spLab"><strong><?!= seoCapital(HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(url))).evaluate().getContent()) ?></strong></label><div id="contentPlayer"><iframe class="z-depth-5 card-panel deep-purple darken-1 scale-transition scale-out scale-in btn-large" src="<?= HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(url))).evaluate().getContent() ?>" id="eventRes01" class="menu-img grey darken-4 z-depth-5" style="width: 100%; height: 100%; border: none;" allow="thislay" allow="encrypted-media" title="Dontime Life Website" frameborder="0" allowfullscreen ></iframe></div></a></nav></label></div><br /><input type="hidden" value="<?= getScriptUrl() ?>" id="breakUrl" /></body></html><script>var appUrl
        // = document.getElementById("breakUrl");</script>`);
        //     html.url = getScriptUrl().toString() + "?func=" + fx;
        // html.nav = fx;
        //     return html.evaluate().getContent();
        // }

        htmlContent = `<!DOCTYPE html><html lang="en"><body><div><label><nav class="center"><a id="caller" href="<?= getUrl(ScriptApp) ?>?func=<?= nav ?>" target="_top">update<label id="spLab"><strong><?!= seoCapital(HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(formUrl))).evaluate().getContent()) ?></strong></label><div id="contentPlayer"><iframe class="z-depth-5 card-panel deep-purple darken-1 scale-transition scale-out scale-in btn-large" src="<?= HtmlService.createTemplate(decodeURIComponent(encodeURIComponent(formUrl))).evaluate().getContent() ?>" id="eventRes01" class="menu-img grey darken-4 z-depth-5" style="width: 100%; height: 100%; border: none;" allow="thislay" allow="encrypted-media" title="Dontime Life Website" frameborder="0" allowfullscreen ></iframe></div></a></nav></label></div><br /><input type="hidden" value="<?= getScriptUrl() ?>" id="breakUrl" /></body></html><script>var appUrl
        = document.getElementById("breakUrl");</script>`;
        html = HtmlService.createTemplate(htmlContent);
        html.formurl =
          getScriptUrl() + "?func=" + fx + (payLoad ? "&args=" + payLoad : "");
        html.nav = fx;
        html.action = payLoad;
        supUrl =
          getScriptUrl().toString() +
          "?func=" +
          fx +
          "&args=" +
          (payLoad ? encodeURIComponent(payLoad) : "");
        executed++;
        // form = formMaker();
        if (payLoad && typeof payLoad === "object") {
          if (Array.isArray(payLoad)) {
            formattedPayload = payLoad
              .map((item) => {
                if (typeof item === "string") {
                  return item;
                }
                return JSON.stringify(item);
              })
              .join(", ");
          } 
          else {
            values = Object.values(payLoad)
              .map((value) => {
                if (typeof value === "string") {
                  return value;
                }
                return JSON.stringify(value);
              })
              .join(", ");
            formattedPayload = values;
          }
        }
        payT = fx;
        if (formattedPayload) {
          payT += String("(" + formattedPayload + ")").toUpperCase();
        } 
        else {
          if (payLoad) {
            payT += String("(" + payLoad + ")").toUpperCase();
          }
        }
        // payT = payT.toUpperCase();
        try {
          form = classFiles([formattedPayload][0] || payLoad).objTest;
          webAppObj = {
            funcStr: globalThis[supFunc.func]?.toString(),
            url: form,
          };
        } 
        catch (balance) {
          form =
            classFiles([formattedPayload][0] || payLoad).objTest ||
            formMaker(payT, "misForms", autoGlobe.functionRegistry.time);
          executed++;

          if (typeof form === "object") {
            // fileManager(coData.rndTitle, "Forms")
            Logger.log(
              `Created new form: ${form.getTitle()} - ${form.getEditUrl()}`,
            );

            // --- Set Basic this.form Properties ---

            // Randomly decide to collect email or not
            form.setCollectEmail(Math.random() < 0.5);

            // Randomly decide to show progress bar for multi-section forms
            runChance = Math.random();
            if (runChance < 0.7) {
              form.setProgressBar(true);
            }

            // --- Add Sections and Questions ---

            if (fx) {
              form
                .addSectionHeaderItem()
                .setTitle(globalThis[supFunc.func].toString());
            } 
            else {
              form.addSectionHeaderItem().setTitle("No Function Found");
            }
            if (supFunc && supFunc.res) {
              if (typeof supFunc.res === "object") {
                form.addSectionHeaderItem().setTitle(JSON.stringify(supFunc.res));
              } 
              else {
                form.addSectionHeaderItem().setTitle(supFunc.res);
              }
            }
            runChance = Math.random();
            if (runChance < 0.7) {
              form.addTextItem().setTitle("Your Name").setRequired(true);
            }
            runChance = Math.random();
            if (runChance < 0.7) {
              form.addDateItem().setTitle("Birth Date").setRequired(true);
            }
            runChance = Math.random();
            if (runChance < 0.7) {
              form
                .addParagraphtTextItem()
                .setTitle("Your Message")
                .setRequired(true);
            }
            form.setConfirmationMessage("Thanks for your feedback !!");
          }
          webAppObj = {
            funcStr: globalThis[supFunc.func]?.toString(),
            url: form.getPublishedUrl(),
          };
        }
        console.log("Final app:", supFunc.res);
        argsObject = { index: webAppObj, app: supFunc.res, link: supUrl };
      } 
      else {
        try {
          // if (supFunc) {
          //   response = UrlFetchApp.fetch(supFunc.args, {
          //     followRedirects: false, // Prevent automatic redirects
          //   });
          // } else {
          //   response = UrlFetchApp.fetch(validUrl?.hostname, {
          //     followRedirects: false, // Prevent automatic redirects
          //   });
          // }
          response = UrlFetchApp.fetch(
            validUrl?.url,
            {
              followRedirects: false, // Prevent automatic redirects
              muteHttpExceptions: true,
            },
          );
        } 
        catch (e) {
          Logger.log("Error fetching URL: ", e.toString());
          console.error("Error fetching URL: ", e.toString());
          htmlData = "Error fetching URL: " + e.toString();
          supUrl = validUrl?.hostname;
          try {
            form = classFiles(String(text).toUpperCase()).objTest;
            responseObj = {
              dataStr: htmlData || seoPastTime(validUrl?.hostname),
              url: form,
            };
          } 
          catch (balance) {
            // var form = formMaker();
            form =
              classFiles(String(text).toUpperCase()).objTest ||
              formMaker(
                [JSON.stringify(text)].join("").toUpperCase(),
                "misForms",
                autoGlobe.functionRegistry.time,
              );
            executed++;

            if (typeof form === "object") {
              // fileManager(coData.rndTitle, "forms")
              Logger.log(
                `Created new form: ${form.getTitle()} - ${form.getEditUrl()}`,
              );

              // --- Set Basic form Properties ---

              // Randomly decide to collect email or not
              form.setCollectEmail(Math.random() < 0.5);

              // Randomly decide to show progress bar for multi-section forms
              runChance = Math.random();
              if (runChance < 0.7) {
                form.setProgressBar(true);
              }

              // --- Add Sections and Questions ---

              form.addSectionHeaderItem().setTitle(htmlData);
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Industry").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Sector").setRequired(true);
              }
              form
                .addParagraphtTextItem()
                .setTitle("Industry/Market Corrections")
                .setRequired(false);
              form.addParagraphtTextItem().setTitle("News").setRequired(false);
              form
                .addParagraphtTextItem()
                .setTitle("Economic/Business Cycles")
                .setRequired(false);
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Stock Price").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Outstanding Shares").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Quarterly Earnings").setRequired(true);
              }
              form
                .addTextItem()
                .setTitle("Annualized Net Income")
                .setRequired(false);
              form.addTextItem().setTitle("Total Equity").setRequired(false);
              form.addTextItem().setTitle("Retained Earnings").setRequired(false);
              runChance = Math.random();
              if (runChance < 0.7) {
                form
                  .addTextItem()
                  .setTitle("Cash & Marketable Securities")
                  .setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form
                  .addTextItem()
                  .setTitle("Accounts Receivable")
                  .setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Inventories").setRequired(true);
              }
              form
                .addTextItem()
                .setTitle("Long-term Investments")
                .setRequired(false);
              form.addTextItem().setTitle("Net PP&E").setRequired(false);
              runChance = Math.random();
              if (runChance < 0.7) {
                form
                  .addTextItem()
                  .setTitle("Current Financial Liabilities")
                  .setRequired(true);
              }
              form
                .addTextItem()
                .setTitle("Long-term Interest-bearing Debts")
                .setRequired(false);
              form
                .addTextItem()
                .setTitle("Current Year Total Earnings")
                .setRequired(false);
              form
                .addTextItem()
                .setTitle("Base Year Total Earnings")
                .setRequired(false);
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addTextItem().setTitle("Your Name").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form.addDateItem().setTitle("Birth Date").setRequired(true);
              }
              runChance = Math.random();
              if (runChance < 0.7) {
                form
                  .addParagraphtTextItem()
                  .setTitle("Your Message")
                  .setRequired(true);
              }
              form.setConfirmationMessage("Thanks for your feedback !!");
            responseObj = {
                dataStr: seoPastTime(validUrl?.hostname),
                url: form.getPublishedUrl(),
              };
              executed++;
            }
          }
        }
        try {
          if (response) {
            res = response.getResponseCode();
            if (res) {
              if (res === 429) {
                retries++;
                delay += 2;
                Utilities.sleep(delay + Math.random() * 500);
                Logger.log(`Rate limit hit, retrying in ${delay} ms`);
                while (retries < maxRetries) {
                  try {
                    response = UrlFetchApp.fetch(
                      validUrl?.hostname,
                      {
                        followRedirects: false, // Prevent automatic redirects
                        muteHttpExceptions: true,
                      },
                    );
                  } 
                  catch (error) {
                    Logger.log("Error fetching data: " + error);
                    retries++;
                    delay += 2;
                    Utilities.sleep(delay);
                  }
                }
                Logger.log("Max retries reached, failed to fetch data.");
              } 
              else {
                if (res >= 300 && res < 400) {
                  // Redirect occurred
                  location = String(response.getHeaders().Location).indexOf(":") > 1? String(response.getHeaders().Location).substring(0,String(response.getHeaders().Location).length - 5):String(response.getHeaders().Location);
                  console.log("event; result from response getHeaders: ", location);
                  htmlData = UrlFetchApp.fetch(location, {
                    followRedirects: true,
                    muteHttpExceptions: true,
                  }).getContentText();
                  supUrl = location;
                  try {
                    form = classFiles(
                      String(text).toUpperCase(),
                    ).objTest;
                    responseObj = {
                      dataStr: htmlData || seoPastTime(vaURL(this.location).validatedResult.hostname),
                      url: form,
                    };
                  } 
                  catch (balance) {
                    // var form = formMaker();
                    form =
                      classFiles(String(text).toUpperCase()).objTest ||
                      formMaker(
                        [JSON.stringify(text)].join("").toUpperCase(),
                        "misForms",
                        autoGlobe.functionRegistry.time,
                      );
                    executed++;

                    if (typeof form === "object") {
                      // fileManager(coData.rndTitle, "forms")
                      Logger.log(
                        `Created new form: ${form.getTitle()} - ${form.getEditUrl()}`,
                      );

                      // --- Set Basic form Properties ---

                      // Randomly decide to collect email or not
                      form.setCollectEmail(Math.random() < 0.5);

                      // Randomly decide to show progress bar for multi-section forms
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.setProgressBar(true);
                      }

                      // --- Add Sections and Questions ---

                      form
                        .addSectionHeaderItem()
                        .setTitle("Redirect occurred\n" + htmlData);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Industry").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Industry").setRequired(true);
                      }
                      form
                        .addParagraphtTextItem()
                        .setTitle("Industry/Market Corrections")
                        .setRequired(false);
                      form
                        .addParagraphtTextItem()
                        .setTitle("News")
                        .setRequired(false);
                      form
                        .addParagraphtTextItem()
                        .setTitle("Economic/Business Cycles")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Stock Price")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Outstanding Shares")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Quarterly Earnings")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Annualized Net Income")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Total Equity")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Retained Earnings")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Cash & Marketable Securities")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Accounts Receivable")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Inventories")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Long-term Investments")
                        .setRequired(false);
                      form.addTextItem().setTitle("Net PP&E").setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Current Financial Liabilities")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Long-term Interest-bearing Debts")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Current Year Total Earnings")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Base Year Total Earnings")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Your Name").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addDateItem().setTitle("Birth Date").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addParagraphtTextItem()
                          .setTitle("Your Message")
                          .setRequired(true);
                      }
                      form.setConfirmationMessage("Thanks for your feedback !!");
                      responseObj = {
                        dataStr: seoPastTime(vaURL(location).validatedResult.hostname),
                        url: form.getPublishedUrl(),
                      };
                    }
                  }
                } 
                else {
                  // No redirect or other error
                  location = response.getContentText();
                  htmlData = location;
                  supUrl = validUrl.hostname;
                  try {
                    form = classFiles(
                      String(text).toUpperCase(),
                    ).objTest;
                    responseObj = {
                      dataStr: seoPastTime(validUrl.hostname),
                      url: form,
                    };
                  } 
                  catch (balance) {
                    // var this.form = formMaker();
                    form =
                      classFiles(String(text).toUpperCase()).objTest ||
                      formMaker(
                        [JSON.stringify(text)].join("").toUpperCase(),
                        "misForms",
                        autoGlobe.functionRegistry.time,
                      );
                    executed++;

                    if (typeof form === "object") {
                      // fileManager(coData.rndTitle, "Forms")
                      Logger.log(
                        `Created new form: ${form.getTitle()} - ${form.getEditUrl()}`,
                      );

                      // --- Set Basic form Properties ---

                      // Randomly decide to collect email or not
                      form.setCollectEmail(Math.random() < 0.5);

                      // Randomly decide to show progress bar for multi-section forms
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.setProgressBar(true);
                      }

                      // --- Add Sections and Questions ---

                      form
                        .addSectionHeaderItem()
                        .setTitle("No redirect or other error\n" + htmlData);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Industry").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Sector").setRequired(true);
                      }
                      form
                        .addParagraphtTextItem()
                        .setTitle("Industry/Market Corrections")
                        .setRequired(false);
                      form
                        .addParagraphtTextItem()
                        .setTitle("News")
                        .setRequired(false);
                      form
                        .addParagraphtTextItem()
                        .setTitle("Economic/Business Cycles")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Stock Price")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Outstanding Shares")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Quarterly Earnings")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Annualized Net Income")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Total Equity")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Retained Earnings")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Cash & Marketable Securities")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Accounts Receivable")
                          .setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Inventories")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Long-term Investments")
                        .setRequired(false);
                      form.addTextItem().setTitle("Net PP&E").setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addTextItem()
                          .setTitle("Current Financial Liabilities")
                          .setRequired(true);
                      }
                      form
                        .addTextItem()
                        .setTitle("Long-term Interest-bearing Debts")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Current Year Total Earnings")
                        .setRequired(false);
                      form
                        .addTextItem()
                        .setTitle("Base Year Total Earnings")
                        .setRequired(false);
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addTextItem().setTitle("Your Name").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form.addDateItem().setTitle("Birth Date").setRequired(true);
                      }
                      runChance = Math.random();
                      if (runChance < 0.7) {
                        form
                          .addParagraphtTextItem()
                          .setTitle("Your Message")
                          .setRequired(true);
                      }
                      form.setConfirmationMessage("Thanks for your feedback !!");
                      responseObj = {
                        dataStr: seoPastTime(validUrl.hostname),
                        url: form.getPublishedUrl(),
                      };
                    }
                  }
                }
              }
            }
          }
        } catch (e) {
          Logger.log("Error resolving TinyURL: " + e.toString());
          console.error("Error resolving TinyURL: ", e.toString());
        }
        console.log("Final app:", htmlData);
        argsObject = { index: responseObj, app: htmlData, link: supUrl };
      }
      if (true) {
        if (true) {
          this.text = text;// || [this.funcUno, this.parsedFuncArgs];
          this.executed = executed;
          this.form = form;
          this.runChance = runChance;
          this.supUrl = supUrl;
          this.url = url;
          this.argsObject = argsObject;
        }
        if (supFunc) {
          this.supFunc = supFunc;
          this.htmlContent = htmlContent;
          this.html = html;
          this.webAppObj = webAppObj;
          if (isError) {
            this.isError = isError;
            this.earlyReturn = earlyReturn;
            this.errorUrl = errorUrl;
          }
          if (fx) {
            this.fx = fx;
          }
          if (payLoad) {
            this.payLoad = payLoad;
          }
          if (formattedPayload) {
            this.formattedPayload = formattedPayload;
          }
          if (payT) {
            this.payT = payT;
          }
        }
        if (false) {
          this.maxRetries = maxRetries;
          this.truSup = truSup;
          this.funcSup = funcSup;
          this.rndSup = rndSup;
          this.values = values;
        }
        if (validUrl) {
          this.validUrl = validUrl
          this.response = response;
          this.res = res;
          this.location = location;
          this.htmlData = htmlData;
          this.responseObj = responseObj;
          if (false) {
            this.retries = retries;
            this.delay = delay;
          }
        }
      }
    }
  }
  let createMis = new MisCreator(text);
  return createMis
}

function misStC(func, someArgs) {
  class MisStCreator {
    constructor(func, someArgs) {
      // super(func, someArgs);
      console.log(
        "\nMisStCreator(func: " +
          func +
          ", someArgs: " +
          someArgs +
          ")\n "
      );
      let argsX = []; // Holds function names found
      let initialContent = []; // Renamed to clearly indicate initial, raw arguments
      let holdResolvedArgsX;
      let args = {}; // Arguments for the current function call
      let resolvedArgs = []; // Resolved arguments array for the current function
      let missingParams = []; // Parameters that couldn't be resolved

      // let funcUno = decodeURIComponent(func);
      // let funcDos = decodeURIComponent(someArgs);
      let trueFunc = autoGlobe.trueVfalse(func);
      console.log("trueFunc = " + trueFunc, autoGlobe.executed++);
      let trueSomeArgs = autoGlobe.trueVfalse(someArgs);
      console.log("trueSomeArgs = " + trueSomeArgs, autoGlobe.executed++);
      let funcUno = trueFunc
        ? decodeURIComponent(func)
        : autoGlobe.functionRegistry.proSort();
      console.log("funcUno = " + funcUno, autoGlobe.executed++);
      let funcDos = trueSomeArgs ? decodeURIComponent(someArgs) : trueSomeArgs;
      // autoGlobe.numVarRnd = randNum(funcUno.toString()); 
      // Assuming randNum is globally accessible
      console.log("DEBUG: line 2972\nnumVarRnd = " + autoGlobe.functionRegistry.numVarRnd, autoGlobe.executed++);

      if (funcUno || funcDos) {

        // let vals = [
        //   funcDos !== "undefined" && funcDos !== null // More robust check for funcDos
        //     ? [funcUno].concat(Object.values(funcDos)) // Object.values returns an array, avoid nesting it [[]]
        //     : [funcUno],
        // ]
        //   .toString()
        //   .split(",");
        // this.vals = vals;
        let arrUno = Array.isArray(func);
        let arrDos = autoGlobe.trueVfalse(someArgs);
        console.log("arrDos = " + arrDos, autoGlobe.executed++);
        let vals;
        if (arrUno && arrDos) {
          vals = Object.values(func).toString().split(",").concat(someArgs);
        } 
        else {
          if (arrUno && !arrDos) {
            vals = Object.values(func).toString().split(",");
          } 
          else {
            if (!arrUno && arrDos) {
              vals = [func].concat(someArgs);
            } 
            else {
              if (!arrUno && !arrDos) {
                vals = [func];
              }
            }
          }
        }

        vals.forEach((pro) => {
          // this.proFact = autoGlobe.trueVfalse(pro)
          let keysArrArr;
          if (true) {
            if (false) {
              this.keysArrArr = keysArrArr;
              this.keyPro = keyPro;
              this.keyProParams = keyProParams;
              this.realItem = realItem;
            }
          }
          if (typeof pro !== "string" && pro !== null) {
            let proKeyValue = Object.keys(pro);
            if (true) {
              if (false) {
                this.proKeyValue = proKeyValue;
              }
            }
            keysArrArr = proKeyValue.length > 0;
          } 
          else {
            keysArrArr = false;
          }
          let keyPro = keysArrArr? pro : [pro];
          let keyProParams;
          let realItem;
          if (keyPro && Array.isArray(keyPro)) {
            let funcLimit = [];
            let paramLimit = [];
            keyPro?.forEach((subParam, proIndex) => {
              let subArrArr;
              let theSP;
              let rtParam
              if (typeof subParam !== "string" && subParam !== null) {
                let subValue = Object.values(subParam).toString().split(",");
                subArrArr = subValue.length > 0;
                if (true) {
                  if (false) {
                    this.subValue = subValue;
                  }
                }
              } 
              else {
                subArrArr = false;
              }
              if (subArrArr && subParam.length >= 1) {
                subParam.forEach((subA, subAIndex) => {
                  rtParam = subA[subAIndex];
                  keyProParams =
                    typeof subA === "object" || Array.isArray(subA)
                      ? crmT(rtParam)
                      : crmT(subA);
                  console.log("keyProParams = " + keyProParams, autoGlobe.executed++);
                  if (keyProParams >= 0) {
                    argsX.push(autoGlobe.functionRegistry.fileList[keyProParams]);
                    console.log("argsX = " + argsX, autoGlobe.executed++);
                  } 
                  else {
                    // keyProParams = ;
                    if (typeof subA === "object" && !Array.isArray(subA)) {
                      theSP = subA;
                      initialContent.push(subA);
                    } 
                    else { 
                      if (Array.isArray(subA)) {
                        theSP = subA;
                        initialContent.push(rtParam);
                      } 
                      else {
                        theSP = subA;
                        initialContent.push(subA);
                      }
                    }
                  }
                });
                // let rtParamA = subParam[proIndex];
                // this.rtParamA = rtParamA;
                // keyProParams = crmT(rtParamA);
              } 
              else {
                // keyProParams = crmT(subParam);
                realItem = autoGlobe.trueVfalse(subParam);
                console.log("realItem = " + realItem, autoGlobe.executed++);
              }
              // realItem;
              // if (typeof subParam !== "string" && subParam !== null) {
              //   let subKeyValue = Object.keys(subParam);
              //   this.subKeyValue = subKeyValue;
              //   realItem = subKeyValue.length > 0;
              // }
              // else {
              //   realItem = false;
              // }
              if (realItem) {
                rtParam = subParam[proIndex];
                keyProParams =
                  typeof subParam === "object" || Array.isArray(subParam)
                    ? crmT(rtParamA)
                    : crmT(subParam);
                console.log("keyProParams = " + keyProParams, autoGlobe.executed++);
                if (keyProParams >= 0) {
                  argsX.push(autoGlobe.functionRegistry.fileList[keyProParams]);
                  console.log("argsX = " + argsX, autoGlobe.executed++);
                } 
                else {
                  // keyProParams = ;
                  if (typeof subParam === "object" && !Array.isArray(subParam)) {
                    theSP = subParam;
                    initialContent.push(subParam);
                  } 
                  else {
                    if (Array.isArray(subParam)) {
                      theSP = subParam;
                      initialContent.push(rtParam);
                    } 
                    else {
                      theSP = subParam;
                      initialContent.push(subParam);
                    }
                  }
                }
              }
              if (true) {
                if (false) {
                  this.subArrArr = subArrArr;
                  this.theSP = theSP;
                  this.rtParam = rtParam;
                }
              }
            });
            // if (funcLimit.length > 0) {
            //   argsX.push(funcLimit);
            // }
            // if (paramLimit.length > 0) {
            //   initialContent.push(paramLimit);
            // }
            if (true) {
              if (false) {
                this.funcLimit = funcLimit;
                this.paramLimit = paramLimit;
              }
            }
          } 
          else {
            realItem = autoGlobe.trueVfalse(pro);
            console.log("realItem = " + realItem, autoGlobe.executed++);
            if (realItem) {
              for (var key in keyPro) {
                keyProParams =
                  typeof pro === "object" || Array.isArray(pro)
                    ? crmT(pro[key])
                    : crmT(pro);
                console.log("keyProParams = " + keyProParams, autoGlobe.executed++);
                if (keyProParams >= 0) {
                  argsX.push(autoGlobe.functionRegistry.fileList[keyProParams]);
                  console.log("argsX = " + argsX, autoGlobe.executed++);
                } 
                else {
                  // keyProParams = ;
                  initialContent.push(
                    typeof pro === "object" || Array.isArray(pro) ? pro[key] : pro,
                  );
                }
              }
            }
          }
        });


        if (argsX.length > 0) {
          console.log("Check if there are functions to process", argsX);
          // Check if there are functions to process
          let allErrors = {};
          let arrDRnd = null;
          let fParams = autoGlobe.functionRegistry.paramsList; // Assuming gsFParams is globally accessible
          console.log("fParams = " + JSON.stringify(fParams.slice(0, 1)), autoGlobe.executed++);
          console.log("global functions list length:", Object.keys(fParams).length);
          let resCount = 0;

          argsX.forEach((result) => {
            // 'result' is the function name (e.g., 'renderFile')
            console.log(
              "--- Inside argsX.forEach loop, BEFORE any other logic ---",
            );
            console.log('Current "result" (function name):', result);
            console.log(
              'Value of "initialContent" at start of this iteration:',
              initialContent,
            );

            console.log("argsX result " + resCount + ": " + result);

            let searchString = fParams.find((fP) => {
              let dP = fP.name;
              let noDP = dP == result;
              if (noDP) {
                dP = fP;
                return fP.name == result;
              }
              if (true) {
                if (dP) {
                  this.dP = dP;
                }
                if (noDP) {
                  this.noDP = noDP;
                }
              }
            });
            console.log(JSON.stringify(searchString));
            let declaredParams = []; // Initialize here for wider scope

            if (searchString && searchString.parameters) {
              declaredParams = searchString.parameters;
              console.log(
                "Current initialContent: " +
                  initialContent +
                  "\nDeclared parameters for " +
                  result +
                  ": " +
                  declaredParams,
              );

              // --- SINGLE, CORRECT BLOCK FOR MAPPING INPUTS TO DECLARED PARAMETERS ---
              // `orderedArgs` will hold the values from `initialContent` mapped to `declaredParams` order
              let orderedArgsForCurrentFunc = [];
              let contentMap = {}; // Reset contentMap for each function

              // First, populate contentMap with any named matches (if initialContent is not just positional)
              // This part assumes initialContent might contain named arguments. If it's strictly positional, this loop can be simplified.
              let htmlArray = autoGlobe.functionRegistry.getHtmlList();
              // [
              //   `untitled proMedia epaWebsite callBack oddChances jsGame checkOnDay uiAccess popUpOpen congressLeg congressMembers jFundamentals gnuFree myGNUFreeJS Section3.Challenge1 cors edgarFriendly editor ssForms styling theRoll theWorks userInterfaceAccess cGWI`,
              // ]
              //   .toString()
              //   .split(" ");
              console.log("htmlArray = " + htmlArray, autoGlobe.executed++);
              let allFolders;
              function payLoadReg() {
                let rndE = objectOfS(
                  ["parameter"],
                  [
                    [
                      ["func", result],
                      ["args", [...initialContent]],
                    ],
                  ],
                  autoGlobe.functionRegistry.time,
                );
                console.log("rndE = " + rndE, autoGlobe.executed++);
                let funcUnoMis = rndE.parameter["func"];
                let funcDosMis = rndE.parameter["args"];
                let payLoad = null; // Initialize payLoad
                let recurCall = autoGlobe.functionRegistry.proSort();

                // Ensure globalThis[funcUnoMis] exists before calling
                if (
                  recurCall.indexOf(funcUnoMis) === -1 ||
                  recurCall.indexOf(funcDosMis) === -1
                ) {
                  // Prevent infinite recursion
                  console.warn(
                    "Attempted to call misSt recursively from 'data' parameter generation. Skipping.",
                  );
                  payLoad = "Recursive call prevented.";
                } 
                else {
                  if (typeof globalThis[funcUnoMis] === "function") {
                    console.log(
                      "DEBUG, \nMisStCreator\globalThis[funcUnoMis]:",
                      globalThis[funcUnoMis].toString(),
                    );
                    payLoad = globalThis[funcUnoMis].apply(this, funcDosMis);
                    console.log("payLoad = " + payLoad, autoGlobe.executed++);
                  } 
                  else {
                    console.warn(
                      "Function for 'data' parameter not found:",
                      funcUnoMis,
                    );
                    payLoad = "Function not found for data generation.";
                  }
                }
                if (true) {
                  if (rndE) {
                    this.rndE = rndE;
                    this.funcUnoMis = funcUnoMis;
                    this.funcDosMis = funcDosMis;
                    this.payLoad = payLoad;
                    this.recurCall = recurCall;
                  }
                }
              }

              initialContent.forEach((item) => {
                console.log(
                  "DEBUG: \nMisStCreator\norderedArgsForCurrentFunc:",
                  orderedArgsForCurrentFunc,
                );
                declaredParams.forEach((declaredParam) => {
                  // More precise matching for named arguments or specific values
                  if (item === declaredParam) {
                    // Exact match for a declared parameter name
                    contentMap[declaredParam] = item;
                  }
                  // If you also want to match if the item *contains* the declared param, be very careful:
                  // else if (typeof item === 'string' && item.includes(declaredParam)) {
                  //    // This can be tricky. Maybe only if item is longer and contains the param as a substring,
                  //    // or if you have specific parsing rules. For simplicity, sticking to exact match here.
                  //    contentMap[declaredParam] = item;
                  // }
                });
              });

              // Then, build orderedArgsForCurrentFunc based on declaredParams order
              // This prioritizes `initialContent` by position, then fills from `contentMap` if any.
              declaredParams.forEach((paramName, index) => {
                console.log(
                  "DEBUG: line 3114\nMisStCreator\norderedArgsForCurrentFunc:",
                  orderedArgsForCurrentFunc,
                );
                // Try to get a positional argument first from initialContent
                if (
                  initialContent[index] !== undefined &&
                  initialContent[index] !== null &&
                  paramName
                ) {
                  orderedArgsForCurrentFunc.push(initialContent[index]);
                  console.log(
                    "DEBUG, Try to get a positional argument first from initialContent: \nMisStCreator\norderedArgsForCurrentFunc:",
                    orderedArgsForCurrentFunc,
                  );
                }
                // Fallback to contentMap if a named argument was found, and not already set positionally
                else {
                  if (contentMap.hasOwnProperty(paramName)) {
                    orderedArgsForCurrentFunc.push(contentMap[paramName]);
                    console.log(
                      "DEBUG, Fallback to contentMap if a named argument was found, and not already set positionally: \nMisStCreator\norderedArgsForCurrentFunc:",
                      orderedArgsForCurrentFunc,
                    );
                  }
                  // Otherwise, the parameter is missing for now
                  else {
                    orderedArgsForCurrentFunc.push(null);
                    console.log(
                      "DEBUG, the parameter is missing for now: \nMisStCreator\norderedArgsForCurrentFunc:",
                      orderedArgsForCurrentFunc,
                    );
                  }
                }
              });

              console.log(
                "Ordered arguments for " +
                  result +
                  ": " +
                  orderedArgsForCurrentFunc,
              );

              // --- RESOLVE ARGUMENTS FOR THE CURRENT FUNCTION CALL ---
              // Loop through declared parameters and assign values from `orderedArgsForCurrentFunc`
              declaredParams.forEach((declaredParamName, index) => {
                console.log(
                  "DEBUG: \nMisStCreator\norderedArgsForCurrentFunc:",
                  orderedArgsForCurrentFunc,
                );
                let userProvidedValue = orderedArgsForCurrentFunc[index]; // Get the mapped value

                console.log(
                  'Value of "' + declaredParamName + '" (userProvidedValue):',
                  userProvidedValue,
                );

                // --- YOUR SPECIFIC PARAMETER RESOLUTION LOGIC ---
                // IMPORTANT: Only check `declaredParamName` here, as `paramName` would be derived from `orderedArgsForCurrentFunc`
                if (userProvidedValue === null || userProvidedValue === undefined) {
                  if (declaredParamName === "e") {
                    arrDRnd = appSort();
                    let searchResult = randomSubstance(0, arrDRnd.length, arrDRnd).myNewArr;
                    let eResult = fParams.find((rndS) => {
                      return rndS.name === arrDRnd[Math.floor(Math.random() * Math.floor(arrDRnd.length))];
                    });
                    while (!eResult) {
                      arrDRnd = appSort();
                      searchResult = randomSubstance(0, arrDRnd.length, arrDRnd).myNewArr;
                      eResult = fParams.find((rndS) => {
                        return rndS.name === arrDRnd[Math.floor(Math.random() * Math.floor(arrDRnd.length))];
                      });
                    }
                    console.log("resolved e.parameter pre-result", eResult);
                    try {
                      console.log("DEBUG: line 3380\nCheck/Balance for " + JSON.stringify(eResult?.toString()));
                    } 
                    catch (check) {
                      console.log("DEBUG: line 3382\nCheck/Balance for " + eResult?.toString());
                    }
                    if (typeof eResult === "string" && eResult !== "undefined") {
                      args[declaredParamName] = objectOfS(
                        ["parameter"],
                        [
                          [
                            ["func", eResult],
                            ["action", "getData"],
                            ["file", "uiAccess"],
                          ],
                        ],
                        autoGlobe.functionRegistry.time,
                      );
                    } 
                    else {
                      if (
                        typeof eResult === "object" &&
                        eResult !== null &&
                        eResult.name
                      ) {
                        args[declaredParamName] = objectOfS(
                          ["parameter"],
                          [
                            [
                              ["func", eResult.name],
                              [
                                "args",
                                JSON.stringify(orderedArgsForCurrentFunc) || eResult.parameters,
                              ],
                              ["action", "getData"],
                              ["file", "uiAccess"],
                            ],
                          ],
                          autoGlobe.functionRegistry.time,
                        );
                      } 
                      else {
                        if (eResult !== null && eResult && eResult.name) {
                          args[declaredParamName] = objectOfS(
                            ["parameter"],
                            [
                              [
                                ["func", eResult.name],
                                ["action", "getData"],
                                ["file", "uiAccess"],
                              ],
                            ],
                            autoGlobe.functionRegistry.time,
                          );
                        }
                      }
                    }
                    console.log("args[declaredParamName] = " + args[declaredParamName], autoGlobe.executed++);
                    resolvedArgs.push(JSON.stringify(args[declaredParamName]));
                    if (true) {
                      if (searchResult) {
                        this.searchResult = searchResult;
                      }
                      if (eResult) {
                        this.eResult = eResult;
                      }
                    }
                  } 
                  else {
                    if (declaredParamName === "time") {
                      args[declaredParamName] =
                        // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                        //   ? this.userProvidedValue
                        //   :
                        autoGlobe.functionRegistry.time;
                      console.log("args[declaredParamName] = " + args[declaredParamName], autoGlobe.executed++);
                      resolvedArgs.push(args[declaredParamName]);
                    } 
                    else {
                      if (declaredParamName === "data") {
                        // if (
                        //   userProvidedValue !== null &&
                        //   userProvidedValue !== undefined &&
                        //   Array.isArray(userProvidedValue)
                        // ) {
                        //   args[declaredParamName] = userProvidedValue;
                        // } else {
                        // let rndE = objectOfS(
                        //   ["parameter"],
                        //   [
                        //     [
                        //       ["func", "mis"],
                        //       ["args", [result, ...initialContent]],
                        //     ],
                        //   ],
                        //   autoGlobe.functionRegistry.time,
                        // );
                        // this.rndE = rndE;
                        // funcUnoMis = rndE.parameter["func"];
                        // funcDosMis = rndE.parameter["args"];
                        // payLoad = null; // Initialize payLoad

                        // // Ensure globalThis[funcUnoMis] exists before calling
                        // if (funcUnoMis === "misSt") {
                        //   // Prevent infinite recursion
                        //   console.warn(
                        //     "Attempted to call misSt recursively from 'data' parameter generation. Skipping.",
                        //   );
                        //   payLoad = "Recursive call prevented.";
                        // } 
                        // else if (typeof globalThis[funcUnoMis] === "function") {
                        //   payLoad = globalThis[funcUnoMis].apply(this, funcDosMis);
                        // } 
                        // else {
                        //   console.warn(
                        //     "Function for 'data' parameter not found:",
                        //     funcUnoMis,
                        //   );
                        //   payLoad = "Function not found for data generation.";
                        // }
                        // try {
                        //   JSON.parse(result.toString());
                        // } 
                        // catch (check) {
                        //   console.log("Check/Balance for " + result.toString());
                        // }
                        try {
                          console.log("DEBUG: line 3498\nCheck/Balance for " + JSON.parse(String(result)));
                        } 
                        catch (check) {
                          console.log("DEBUG: line 3501\nCheck/Balance for " + String(result));
                        }

                        args[declaredParamName] = {
                          message: payLoadReg(),
                          timestamp: new Date(),
                        };
                        // }
                        resolvedArgs.push(args[declaredParamName]);
                      } 
                      else {
                        if (declaredParamName === "func") {
                          // try {
                          //   JSON.parse(result.toString());
                          // } 
                          // catch (check) {
                          //   console.log("Check/Balance for " + result.toString());
                          // }
                          try {
                            console.log("DEBUG: line 3520\nCheck/Balance for " + JSON.parse(result?.toString()));
                          } 
                          catch (check) {
                            console.log("DEBUG: line 3523\nCheck/Balance for " + result?.toString());
                          }
                          args[declaredParamName] =
                            // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                            //   ? this.userProvidedValue
                            //   :
                            result;
                          resolvedArgs.push(args[declaredParamName]);
                        } 
                        else {
                          if (declaredParamName === "varA") {
                            // try {
                            //   JSON.parse(result.toString());
                            // } 
                            // catch (check) {
                            //   console.log("Check/Balance for " + result.toString());
                            // }
                            try {
                              console.log("DEBUG: line 3541\nCheck/Balance for " + JSON.parse(result?.toString()));
                            } 
                            catch (check) {
                              console.log("DEBUG: line 3544\nCheck/Balance for " + result?.toString());
                            }
                            console.log(
                              "Declared parameter " +
                                declaredParamName +
                                " is not the user provided value " +
                                userProvidedValue +
                                ",",
                              declaredParamName !== userProvidedValue,
                            );
                            // if (
                            //   userProvidedValue !== null &&
                            //   userProvidedValue !== undefined &&
                            //   userProvidedValue !== declaredParamName
                            // ) {
                            //   args[declaredParamName] = userProvidedValue;
                            //   console.log("Error: using ", userProvidedValue);
                            // } 
                            // else {
                            // Simplified random function call logic
                            let randomFuncResult = null;
                            let randomFuncName =
                              fParams[Math.floor(Math.random() * fParams.length)]; //.find((fP) => fP.name !== result); // Use searchString to derive function name if needed
                            console.log("resolved varA pre-result", randomFuncName);
                            if (
                              typeof randomFuncName === "string" &&
                              typeof globalThis[randomFuncName] === "function"
                            ) {
                              randomFuncResult = globalThis[randomFuncName]();
                            console.log("randomFuncResult = " + randomFuncResult, autoGlobe.executed++);
                              console.log("Error: using ", randomFuncName);
                            } 
                            else {
                              if (
                                typeof randomFuncName === "object" &&
                                randomFuncName !== null &&
                                randomFuncName.name &&
                                typeof globalThis[randomFuncName.name] === "function"
                              ) {
                                randomFuncResult = globalThis[randomFuncName.name].apply(
                                  this,
                                  randomFuncName.parameters || [],
                                );
                                console.log("randomFuncResult = " + randomFuncResult, autoGlobe.executed++);
                                console.log(
                                  "Error: using, " +
                                    randomFuncName.name +
                                    " with parameters " +
                                    randomFuncName.parameters,
                                );
                              }
                            }
                            args[declaredParamName] = randomFuncResult;
                            // }
                            resolvedArgs.push(args[declaredParamName]);
                            if (true) {
                              if (randomFuncResult) {
                                this.randomFuncResult = randomFuncResult;
                              }
                              if (randomFuncName) {
                                this.randomFuncName = randomFuncName;
                              }
                            }
                          } 
                          else {
                            if (declaredParamName === "epaAUrl" ||
                                declaredParamName === "rawData") {
                              // if (this.userProvidedValue !== null && this.userProvidedValue !== undefined) {
                              //   args[declaredParamName] = this.userProvidedValue;
                              // } else {
                              console.log("DEBUG: Generating epaAUrl...");
                              let data = coUtility(this.product)[0]; // Assuming 'product' is accessible
                              console.log("data = " + data, autoGlobe.executed++);
                              console.log("DEBUG: data from coUtility:", data);

                              let generatedUrl = null;
                              let rawRes = false;
                              let test2 = false;
                              if (data && typeof data.rndTitle !== "undefined") {
                                let test = productNamePartial(
                                  [data.rndTitle.replace(/,./g, "")].toString().split(" ")[
                                    Math.floor(
                                      Math.random() *
                                        Math.floor(
                                          [data.rndTitle.replace(/,./g, "")]
                                            .toString()
                                            .split(" ").length,
                                        ),
                                    )
                                  ],
                                );
                                console.log("test = " + test, autoGlobe.executed++);
                                console.log("DEBUG: test from productNamePartial:", test);

                                if (test && typeof test.eparegno !== "undefined") {
                                  test2 = productRegNo(test.eparegno);
                                  console.log("DEBUG: test2 from productRegNo:", test2);
                                  console.log("test2 = " + test2, autoGlobe.executed++);

                                  if (
                                    test2 &&
                                    test2.hasOwnProperty("active_ingredients") &&
                                    test2.active_ingredients.length > 0
                                  ) {
                                    let uniqueData = [];
                                    test2.active_ingredients.forEach((ing) => {
                                      if (ing.active_ing) {
                                        let pIName = productIngName(ing.active_ing);
                                        console.log("pIName = " + pIName, autoGlobe.executed++);
                                        if (typeof pIName !== "undefined") {
                                          uniqueData.push(
                                            pIName["items"] || pIName["first"] || pIName,
                                          );
                                        }
                                        if (true) {
                                          if (false) {
                                            this.pIName = pIName;
                                          }
                                        }
                                      }
                                    });

                                    if (uniqueData.length > 0) {
                                      // Flatten uniqueData if it's an array of arrays
                                      let flatUniqueData = [];
                                      uniqueData.forEach((arr) => {
                                        if (Array.isArray(arr)) {
                                          flatUniqueData.push(...arr);
                                        } else {
                                          flatUniqueData.push(arr);
                                        }
                                      });

                                      let matches = flatUniqueData.filter(
                                        (ac) =>
                                          ac &&
                                          ac.eparegnumber &&
                                          String(ac.eparegnumber)
                                            .toLowerCase()
                                            .includes(String(test2.eparegno).toLowerCase()),
                                      );

                                      if (matches.length > 0) {
                                        let randomKey = Math.floor(
                                          Math.random() * matches.length,
                                        );
                                        let isDataKey = matches[randomKey];
                                        let randomCasNumber = isDataKey["casnumber"];

                                        console.log(
                                          "DEBUG: randomCasNumber generated:",
                                          randomCasNumber,
                                        );
                                        if (randomCasNumber) {
                                          generatedUrl =
                                            "https://ofmpub.epa.gov/sor_internet/registry/substreg/searchandretrieve/substancesearch/search.do?multipleEntriesSearch=&multipleKeys=" +
                                            randomCasNumber +
                                            "&onSRS=true&onChemResourceDir=true&substanceNameScope=beginswith";
                                        }
                                        if (true) {
                                          if (false) {
                                            this.randomKey = randomKey;
                                            this.isDataKey = isDataKey;
                                            this.randomCasNumber = randomCasNumber;
                                          }
                                        }
                                      }
                                      if (true) {
                                        if (false) {
                                          this.flatUniqueData = flatUniqueData;
                                        }
                                        if (matches) {
                                          this.matches = matches;
                                        }
                                      }
                                    }
                                    if (true) {
                                      if (uniqueData && uniqueData.length > 0) {
                                        this.uniqueData = uniqueData;
                                      }
                                    }
                                  }
                                  if (true) {
                                    if (test2) {
                                      this.test2 = test2;
                                    }
                                  }
                                }
                                if (true) {
                                  if (test) {
                                    this.test = test;
                                  }
                                }
                              }
                              if (declaredParamName === "epaAUrl") {
                                args[declaredParamName] = generatedUrl; // Assign the generated URL (or null if not found)
                                console.log(
                                  "DEBUG: Final epaAUrl for args:",
                                  args[declaredParamName],
                                );
                              }
                              else {
                                if (declaredParamName === "rawData") {
                                  args[declaredParamName] = test2; // Assign the generated URL (or null if not found)
                                  console.log(
                                    "DEBUG: Final epaAUrl for args:",
                                    args[declaredParamName],
                                  );
                                }
                              }
                              // }
                              resolvedArgs.push(args[declaredParamName]);
                              if (true) {
                                if (data) {
                                  this.data = data;
                                }
                                if (generatedUrl) {
                                  this.generatedUrl = generatedUrl;
                                }
                              }
                            } 
                            else {
                              if (
                                declaredParamName === "url" ||
                                declaredParamName === "companyNameUrl"
                              ) {
                                // if (
                                //   userProvidedValue !== null &&
                                //   userProvidedValue !== undefined &&
                                //   isValidUrl(userProvidedValue).hostname
                                // ) {
                                //   args[declaredParamName] = userProvidedValue;
                                // } else {
                                // Assuming autoGlobe.functionRegistry.gTree and fileBrowser are accessible
                                let folder = autoGlobe.functionRegistry.getFolderList()[autoGlobe.functionRegistry.numVarRnd];
                                console.log("folder = " + folder, autoGlobe.executed++);
                                args[declaredParamName] = fileBrowser(folder).url;
                                console.log("args[declaredParamName] = " + args[declaredParamName], autoGlobe.executed++);
                                // }
                                resolvedArgs.push(args[declaredParamName]);
                                if (true) {
                                  if (false) {
                                    this.folder = folder;
                                  }
                                }
                              } 
                              else {
                                if (declaredParamName === "object") {
                                  args[declaredParamName] =
                                    // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                    //   ? this.userProvidedValue
                                    //   :
                                    JSON.stringify({});
                                  resolvedArgs.push(args[declaredParamName]);
                                } 
                                else {
                                  if (declaredParamName === "file") {
                                    let rndPage =
                                      htmlArray[Math.floor(Math.random() * htmlArray.length)];
                                    args[declaredParamName] =
                                      // this.userProvidedValue !== null &&
                                      // this.userProvidedValue !== undefined &&
                                      // typeof this.userProvidedValue === "string" &&
                                      // /<[a-z][\s\S]*>/i.test(
                                      //   this.userProvidedValue || this.userProvidedValue !== "file",
                                      // )
                                      //   ? this.userProvidedValue
                                      //   :
                                      rndPage;
                                    resolvedArgs.push(args[declaredParamName]);
                                    if (true) {
                                      if (false) {
                                        this.rndPage = rndPage;
                                      }
                                    }
                                  } 
                                  else {
                                    if (declaredParamName === "fileX") {
                                      let folderX = autoGlobe.functionRegistry.getFolderList()[autoGlobe.functionRegistry.numVarRnd] || false;
                                      console.log("DEBUG: line 3744\nfolderX = " + folderX, autoGlobe.executed++);
                                      let folderRoot = DriveApp.getFoldersByName(folderX); // Assuming Google Apps Script DriveApp
                                      let fileXName = "undefined";
                                      if (folderRoot.hasNext) {
                                        let fileBulk = folderRoot.next().getFiles();
                                        let fileNames = [];
                                        if (fileBulk.hasNext()) {
                                          while (fileBulk.hasNext()) {
                                            let fileUrl = fileBulk.next();
                                            fileNames.push(fileUrl.getName());
                                            if (true) {
                                              if (fileUrl) {
                                                this.fileUrl = fileUrl;
                                              }
                                            }
                                          }
                                          if (fileNames.length > 0) {
                                            fileXName =
                                              fileNames[Math.floor(Math.random() * fileNames.length)];
                                          }
                                        }
                                        if (true) {
                                          if (false) {
                                            this.fileBulk = fileBulk;
                                          }
                                          if (fileNames && fileNames.length > 0) {
                                            this.fileNames = fileNames;
                                          }
                                        }
                                      }
                                      args[declaredParamName] =
                                        // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                        //   ? this.userProvidedValue
                                        //   :
                                        fileXName;
                                      resolvedArgs.push(args[declaredParamName]);
                                      if (true) {
                                        if (folderX) {
                                          this.folderX = folderX;
                                          this.folderRoot = folderRoot;
                                        }
                                        if (fileXName) {
                                          this.fileXName = fileXName;
                                        }
                                      }
                                    } 
                                    else {
                                      if (
                                        declaredParamName === "folderX" ||
                                        declaredParamName === "folder"
                                      ) {
                                        args[declaredParamName] =
                                          // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                          //   ? this.userProvidedValue
                                          //   :
                                          allFolders = autoGlobe.functionRegistry.folderTree;
                                        console.log("allFolders = " + allFolders, autoGlobe.executed++);
                                        allFolders[autoGlobe.functionRegistry.numVarRnd]; // allFolders should be defined or passed
                                        resolvedArgs.push(args[declaredParamName]);
                                      } 
                                      else {
                                        if (
                                          declaredParamName === "numIndex" ||
                                          declaredParamName === "chance" ||
                                          declaredParamName === "infinitum"
                                        ) {
                                          if (declaredParamName === "numIndex" ||
                                          declaredParamName === "chance") {
                                            args[declaredParamName] =
                                              // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                              //   ? this.userProvidedValue
                                              //   :
                                              autoGlobe.functionRegistry.numVarRnd;
                                          }
                                          else {
                                            if (declaredParamName === "infinitum") {
                                              args[declaredParamName] =
                                                // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                                //   ? this.userProvidedValue
                                                //   :
                                                [autoGlobe.functionRegistry.numVarRnd - 1 + " " + autoGlobe.functionRegistry.numVarRnd];
                                            }
                                          }
                                          resolvedArgs.push(args[declaredParamName]);
                                        }
                                        else {
                                          if (["itemName","mainFile"].includes(declaredParamName)) {
                                            let itemNameArray = ["itemName","mainFile"]
                                            let rndItemIndex = Math.floor(
                                              Math.random() *
                                                Math.floor(autoGlobe.uniqueItemArray().length),
                                            );
                                            console.log("rndItemIndex = " + rndItemIndex, autoGlobe.executed++);
                                            let itParam = autoGlobe.uniqueItemArray()[rndItemIndex]["Description"];
                                            args[itemNameArray[itemNameArray.indexOf(declaredParamName)]] =
                                              // userProvidedValue !== null && userProvidedValue !== undefined
                                              //   ? userProvidedValue
                                              //   :
                                              itParam;
                                            console.log("args[declaredParamName] = " + args[declaredParamName], autoGlobe.executed++);
                                            resolvedArgs.push(args[itemNameArray[itemNameArray.indexOf(declaredParamName)]]);
                                            if (true) {
                                              if (false) {
                                                this.itemNameArray = itemNameArray;
                                              }
                                              if (true) {
                                                this.rndItemIndex = rndItemIndex;
                                                this.itParam = itParam;
                                              }
                                            }
                                          } 
                                          else {
                                            if (
                                              ["searchTerm", "text", "tunPlay", "rndTitle", "coKey", "searchString", "rndKey", "search", "searchDTLS", "filterFiles", "fileName", "narrow"].includes(
                                                declaredParamName,
                                              )
                                            ) {
                                              let nameArray = ["searchTerm", "text",  "tunPlay", "rndTitle", "coKey", "searchString", "rndKey", "search", "searchDTLS", "filterFiles", "fileName", "narrow"];
                                              let rndCoIndex = Math.floor(
                                                Math.random() * Math.floor(autoGlobe.uniqueCoArray().length),
                                              );
                                              console.log("rndCoIndex = " + rndCoIndex, autoGlobe.executed++);
                                              let tiParam = autoGlobe.uniqueCoArray()[rndCoIndex]["title"];
                                              console.log("tiParam = " + tiParam, autoGlobe.executed++);
                                              args[nameArray[nameArray.indexOf(declaredParamName)]] =
                                                // userProvidedValue !== null && userProvidedValue !== undefined
                                                //   ? userProvidedValue
                                                //   :
                                                tiParam;
                                              resolvedArgs.push(
                                                args[nameArray[nameArray.indexOf(declaredParamName)]],
                                              );
                                              if (true) {
                                                if (false) {
                                                  this.nameArray = nameArray;
                                                }
                                                if (true) {
                                                  this.rndCoIndex = rndCoIndex;
                                                  this.tiParam = tiParam;
                                                }
                                              }
                                            } 
                                            else {
                                              if (declaredParamName === "stringArray") {
                                                args[declaredParamName] =
                                                  // this.userProvidedValue !== null && this.userProvidedValue !== undefined
                                                  //   ? this.userProvidedValue
                                                  //   :
                                                  appSort(autoGlobe.functionRegistry.numVarRnd); // Assuming appSort is accessible
                                                resolvedArgs.push(args[declaredParamName]);
                                              } 
                                              else {
                                                if (declaredParamName === "argsObject") {
                                                  // try {
                                                  //   JSON.parse(result.toString());
                                                  // } 
                                                  // catch (check) {
                                                  //   console.log("Check/Balance for " + result.toString());
                                                  // }
                                                  try {
                                                    console.log("DEBUG: line 3891\nCheck/Balance for " + JSON.parse(result?.toString()));
                                                  } 
                                                  catch (check) {
                                                    console.log("DEBUG: line 3895\nCheck/Balance for " + result?.toString());
                                                  }
                                                  args[declaredParamName] =
                                                    // this.userProvidedValue !== null &&
                                                    // this.userProvidedValue !== undefined &&
                                                    // Array.isArray(this.userProvidedValue)
                                                    //   ? this.userProvidedValue
                                                    //   :
                                                    JSON.stringify({
                                                      message: payLoadReg(),
                                                      timestamp: new Date(),
                                                    });
                                                  resolvedArgs.push(args[declaredParamName]);
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                } 
                else {
                  // Generic handler for other declared parameters not covered by specific logic
                  if (
                    userProvidedValue !== null &&
                    userProvidedValue !== undefined
                  ) {
                    args[declaredParamName] = userProvidedValue;
                  } 
                  else {
                    missingParams.push(declaredParamName);
                    args[declaredParamName] = false; // Assign null, but mark as missing
                  }
                  if (missingParams.length === 0) {
                    // No need to reassign 'content' here. It should remain the initial input.
                    // The 'args' and 'resolvedArgs' are the output for the current function.
                  } 
                  else {
                    allErrors[result] =
                      `Warning: Missing parameters for ${result}: ${missingParams.join(", ")}`;
                    console.warn(allErrors[result]);
                  }
                  resolvedArgs.push(args[declaredParamName]);
                }
                if (true) {
                  if (userProvidedValue) {
                    this.userProvidedValue = userProvidedValue;
                  }
                }
              }); // End of declaredParams.forEach

              if (true) {
                if (orderedArgsForCurrentFunc && orderedArgsForCurrentFunc.length > 0) {
                  this.orderedArgsForCurrentFunc = orderedArgsForCurrentFunc;
                }
                if (contentMap && Object.keys(contentMap).length > 0) {
                  this.contentMap = contentMap;
                }
                if (false) {
                  this.htmlArray = htmlArray;
                  this.allFolders = allFolders;
                }
              }
            } 
            else {
              console.warn("No declared parameters found for function:", result);
            }

            console.log("Resolved arguments for " + result + ":", args);
            console.log(
              "Resolved parameters Array for " + result + ":",
              resolvedArgs,
            );
            resCount++;

            holdResolvedArgsX = resolvedArgs;
            if (true) {
              if (searchString) {
                this.searchString = searchString;
              }
              if (declaredParams && declaredParams.length > 0) {
                this.declaredParams = declaredParams;
              }
            }

            // You might want to store 'args' or 'resolvedArgs' for each function in argsX if you process multiple.
            // For now, it's scoped to each iteration.
          }); // End of argsX.forEach

          let errorKeys = Object.keys(allErrors);
          if (true) {
            if (allErrors && Object.keys(allErrors).length > 0) {
              this.allErrors = allErrors;
              this.errorKeys = errorKeys;
            }
            if (arrDRnd) {
              this.arrDRnd = arrDRnd;
            }
            if (false) {
              this.fParams = fParams;
            }
            if (resCount && resCount - 1 >= 0) {
              this.resCount = resCount;
            }
          }
        } 
        else {
          console.log("No functions found to call in argsX.");
        }
        console.log(
          "misSt returned :\nfunc = " +
            argsX +
            ":\nargs = " +
            holdResolvedArgsX?.toString().replace(/,/g, " "),
        );
        if (true) {
          if (false) {
            this.arrUno = arrUno;
            this.arrDos = arrDos;
            this.vals = vals;
          }
        }
      }
      // --- Final Execution and Return ---
      // The previous structure was applying 'content' to the called functions.
      // Now, 'initialContent' holds the original args, and 'resolvedArgs' (from the loop) holds the processed args per function.
      // You need to decide how to pass arguments to the actual function call.
      // If argsX has one function, you'd likely pass `resolvedArgs` from that iteration.
      // If argsX has multiple functions, you'll need to store `resolvedArgs` for each function in an array.

      // This section needs careful review based on how you intend to use `args` and `resolvedArgs`
      // outside the `argsX.forEach` loop, especially if `argsX` has multiple functions.

      let finalResultData = null; // To store the output of the function call(s)
      if (argsX) {
        if (argsX.length > 0) {
          if (argsX.length === 1) {
            let funcToCall = argsX[0];
            // You need to decide which arguments to pass here. `resolvedArgs` from the last loop iteration
            // might not be correct if `argsX` has multiple functions.
            // Best to save the resolved args from inside the loop to a map/array.
            // For now, assuming only one function in argsX, use the `resolvedArgs` from that iteration.
            // A more robust solution would pass the `resolvedArgs` from the relevant `argsX.forEach` iteration.
            let lastResolvedArgs = holdResolvedArgsX; // This assumes only one item in argsX for now

            if (typeof globalThis[funcToCall] === "function") {
              try {
                finalResultData = globalThis[funcToCall].apply(
                  this,
                  lastResolvedArgs,
                );
                console.log("finalResultData = " + finalResultData, autoGlobe.executed++);
                console.log(
                  `typeof finalResultData: ${typeof finalResultData}: ${finalResultData} (from direct call)`,
                );
              } 
              catch (e) {
                console.error(
                  `Error calling ${funcToCall} with arguments ${JSON.stringify(lastResolvedArgs)}: ${e.toString()}`,
                );
                finalResultData = `Error calling function: ${e.toString()}`;
              }
            } 
            else {
              console.error("Function not found:", funcToCall);
              finalResultData = `Function not found: ${funcToCall}`;
            }
            if (true) {
              if (true) {
                this.funcToCall = funcToCall;
                this.lastResolvedArgs = lastResolvedArgs;
              }
            }
          } 
          else {
            // Multiple functions in argsX
            finalResultData = [];
            argsX.forEach((funcName, index) => {
              // You would need to store the `resolvedArgs` for each `funcName` during the `argsX.forEach` loop
              // For now, this part assumes `resolvedArgs` would be globally available or stored.
              // This part needs to be adjusted based on the specific `resolvedArgs` for `funcName`.
              // For simplicity, let's assume if there are multiple, they all get the initialContent (or the last resolvedArgs).
              // This is where a Map or Array of objects would be useful: `[{funcName: 'f1', args: ['a','b']}, {funcName: 'f2', args: ['c','d']}]`
              // For this example, let's assume you intend to pass the *initial* raw arguments to all of them if multiple.
              // You'll need to decide on the correct arguments to pass for each function in a multi-function scenario.

              if (typeof globalThis[funcName] === "function") {
                try {
                  // Pass initialContent or a specifically resolved arg for THIS funcName
                  let resultForFunc = globalThis[funcName].apply(
                    this,
                    initialContent,
                  ); // Using initialContent for simplicity for now
                  console.log("resultForFunc = " + resultForFunc, autoGlobe.executed++);
                  finalResultData.push({ [funcName]: resultForFunc });
                  if (true) {
                    if (true) {
                      this.resultForFunc = resultForFunc;
                    }
                  }
                } 
                catch (e) {
                  console.error(
                    `Error calling ${funcName} with arguments ${JSON.stringify(initialContent)}: ${e.toString()}`,
                  );
                  finalResultData.push({
                    [funcName]: `Error calling function: ${e.toString()}`,
                  });
                }
              } 
              else {
                console.error("Function not found:", funcName);
                finalResultData.push({
                  [funcName]: `Function not found: ${funcName}`,
                });
              }
            });
            console.log(
              `typeof ${typeof finalResultData} finalResultData (array of results)`,
            );
          }
        } 
        else {
          console.log(
            "No function to call: Skipping .apply(" + initialContent + ")",
          );
          finalResultData = initialContent;
          console.log(`typeof finalResultData: ${typeof finalResultData} `);
        }
      }

      let argsObject = {
        func: argsX.toString(), // Consider joining with something like ', ' for readability
        args: initialContent, // .toString().replace(/,/g, " "), // This is the original raw args
        res: finalResultData, // The actual result of the function call(s)
      };
      if (true) {
        if (true) {
          this.func = func;
          this.funcUno = funcUno;
          this.funcDos = funcDos;
          this.trueFunc = trueFunc;
          this.trueSomeArgs = trueSomeArgs;
          this.finalResultData = finalResultData;
          this.argsObject = argsObject;
        }
        if (someArgs) {
          this.someArgs = someArgs;
        }
        if (argsX) {
          this.argsX = argsX;
        }
        if (initialContent && initialContent.length > 0) {
          this.initialContent = initialContent;
        }
        if (holdResolvedArgsX) {
          this.holdResolvedArgsX = holdResolvedArgsX;
        }
        if (resolvedArgs) {
          this.resolvedArgs = resolvedArgs;
        }
        if (args) {
          this.args = args;
        }
        if (missingParams) {
          this.missingParams = missingParams;
        }
        if (false) {
        }
      }
    }
  }
  let createMisSt = new MisStCreator(func, someArgs);
  return createMisSt
}

function filesGlobal(strNw, time) {
  class DriveFiles {
    constructor(strNw, time) {
      // super(strNw);
      console.log(
        "strNw is !" +
          !autoGlobe.trueVfalse(strNw) +
          ", = " +
          strNw +
          "\ntime is !" +
          !time +
          ", = " +
          time,
      );

      console.log(
        'DriveFiles: Before iam definition. strNw value: "' +
          strNw +
          '", isFalsy: ' +
          !autoGlobe.trueVfalse(strNw),
      );
      let searArn = false;
      let filedMain = false; // Return null if JSON parsing fails
      let strNwDomain = false
      if (autoGlobe.trueVfalse(strNw)) {
        console.log("DriveFiles: strNw is truthy. testlt() will NOT be called.");
        // if (autoGlobe.domainData.indexOf(strNw) === -1) {
        //   searArn = autoGlobe.domainData[Math.floor(Math.random() * autoGlobe.domainData.length)];
        // }
        // else {
          strNwDomain = autoGlobe.domainData.indexOf(strNw);
          if (strNwDomain > -1) {
            searArn = autoGlobe.domainData[strNwDomain];
          }
        // }
      } else {
        console.log("DriveFiles: strNw is falsy. testlt() will be called.");
        searArn = autoGlobe.domainData[Math.floor(Math.random() * autoGlobe.domainData.length)];
      }
      if (searArn && searArn?.indexOf("http") === -1) {
        searArn = "http://" + searArn;
        filedMain = searArn
      }
      // NOTE: The testlt() call here is still explicit in your code.
      // This means testlt() will be called regardless of strNw's truthiness
      // due to its direct placement before the mainStr assignment.
      // let manString = autoGlobe.trueVfalse(strNw) ? strNw : searArn;
      // console.log("DriveFiles: manString (from testlt()):", manString);
      // let testStrNw = autoGlobe.trueVfalse(strNw) ? manString : manString;
      // console.log("DriveFiles: testStrNw:", testStrNw);
      // let mainStr = autoGlobe.trueVfalse(strNw) ? strNw : testStrNw;
      // console.log("DriveFiles: mainStr (strNw || testStrNw):", mainStr);

      let arn = String(strNw).toLowerCase();
      let iam;
      let dataTree = false;
      let crmCalcResult = false;
      if (!autoGlobe.trueVfalse(searArn)) {
        try {
          iam = JSON.parse(
            cvObj([[String(strNw)]], ["file"], autoGlobe.functionRegistry.time),
          );
          // console.log("iam = " + iam, autoGlobe.executed++);
          // console.log("DriveFiles: iam successfully parsed:", iam);
          if (iam && iam[0] && iam[0]["file"]) {
            console.log('DriveFiles: iam[0]["file"] is:', iam[0]["file"]);
          } else {
            console.warn(
              'DriveFiles: iam or iam[0]["file"] is invalid after parsing.',
            );
          }
        } catch (e) {
          console.error("DriveFiles: Error parsing iam JSON:", e);
          filedMain = null; // Return null if JSON parsing fails
        }
        crmCalcResult = cvObj(iam[0]["file"] || arn);
        console.log("crmCalcResult = " + crmCalcResult, autoGlobe.executed++);
        console.log(
          "DriveFiles: crmCalc result (index of found function or -1): " +
            crmCalcResult,
        );
        // If crmCalcResult is 0 or positive (meaning a function was found),
        // then we stop execution and return null as per your desired guard logic.
        if (crmCalcResult >= 0) {
          console.log(
            "DriveFiles: Matching function name found (index: " +
              crmCalcResult +
              "). Stopping further DriveApp execution.",
          );
          filedMain = null;
        } 
        else {
          // If crmCalcResult is -1 (meaning no function was found),
          // then we proceed with the DriveApp search using DriveApp.searchFiles().
          console.log(
            "DriveFiles: No matching function name found. Proceeding with efficient DriveApp search.",
          );
          dataTree = [];
          let targetFile = iam[0] && iam[0]["file"] ? iam[0]["file"] : null;

          if (!targetFile) {
            console.warn(
              "DriveFiles: targetFile is invalid. Cannot perform DriveApp search. Returning null.",
            );
            filedMain = null;
          }
          // --- EFFICIENT DRIVEAPP SEARCH USING DriveApp.searchFiles() ---
          // Construct the search query. 'title contains' searches file names.
          // Use the exact targetFile for the query.
          let searchQuery = 'title contains "' + targetFile + '"';
          console.log(
            "DriveFiles: Performing DriveApp search with query:",
            searchQuery,
          );
          try {
            let files = DriveApp.searchFiles(searchQuery);

            if (files) {
              while (files.hasNext()) {
                let tempObj = {}
                let file = files.next();
                tempObj.file = this.file;
                let fiTitle = file.getName();
                tempObj.fiTitle = this.fiTitle;
                let fileUrl = file.getUrl();
                tempObj.fileUrl = this.fileUrl;
                dataTree.push(fileUrl);
                console.log("event; DriveApp search result: ", JSON.stringify(tempObj));
                if (true) {
                  if (file) {
                    this.file = file;
                    this.fiTitle = fiTitle;
                    this.fileUrl = fileUrl;
                  }
                }
              }
            }
            if (true) {
              if (false) {
                this.files = files;
              }
            }
          } catch (e) {
            console.error("DriveFiles: Error during DriveApp search:", e);
            filedMain = null; // Handle search errors gracefully
          }
          console.log(
            "DriveFiles: Final dataTree length after search:",
            dataTree.length,
          );
          let rndFiledMain = false;
          if (dataTree.length > 0) {
            rndFiledMain = Math.floor(Math.random() * dataTree.length);
            filedMain = dataTree[rndFiledMain];
            console.log(
              "DriveFiles: Returning a random found file URL:",
              filedMain,
            );
          } 
          else {
            if (dataTree.length === 0) {
              console.warn(
                "DriveFiles: No matching files found after DriveApp search. Returning null.",
              );
              // let dataTree = [];
              // this.dataTree = dataTree;
              // this.options = { muteHttpExceptions: true };
              // this.data = null;
              // try {}
              // catch(fromResponse) {}
              // this.data = getUrlResponse(strNw, this.options)?.app;
              // console.log("data = " + this.data, autoGlobe.executed++);
              // if (!this.data) {
                // --- EFFICIENT DRIVEAPP SEARCH USING DriveApp.searchFiles() ---
                // Construct the search query. 'title contains' searches file names.
                // Use the exact targetFile for the query.
                // let searchQuery = 'title contains "' + strNw + '"';
                // this.searchQuery = searchQuery;
                // console.log(
                //   "DriveFiles: Performing DriveApp search with query:",
                //   searchQuery,
                // );
                // try {
                //   let files = DriveApp.searchFiles(searchQuery);
                //   this.files = files;

                //   while (files.hasNext()) {
                //     let file = files.next();
                //     this.file = file;
                //     let fiTitle = file.getName();
                //     this.fiTitle = fiTitle;
                //     let fileUrl = file.getUrl();
                //     this.fileUrl = fileUrl;
                //     dataTree.push(fileUrl);
                //   }
                // } catch (e) {
                //   console.error("driveManager: Error during DriveApp search:", e);
                //   let filedMain = null; // Handle search errors gracefully
                //   this.filedMain = filedMain;
                // }
                console.log(
                  "DriveFiles: Final dataTree length after search:",
                  dataTree.length,
                );
                if (dataTree.length > 0) {
                  rndFiledMain = Math.floor(Math.random() * dataTree.length);
                  filedMain = dataTree[rndFiledMain];
                  console.log(
                    "DriveFiles: Returning a random found file URL:",
                    filedMain,
                  );
                }
                // else {
                  // if (dataTree.length === 0) {
                    // autoGlobe.executed++;
                    // this.filedSide = createFormFunction(strNw);
                    // this.funcKeys = Object.keys([this.filedSide]);
                    // this.funcUrl = null;
                    // this.funcKeys.forEach((key) => {
                    //   this.funcObj = [this.filedSide][key];
                    //   this.funcUrl = this.funcObj[0];
                    // });
                  // }
                // }
              // }
              // else {
                // let filedMain = strNw;
                // this.filedMain = filedMain;
              // }
            }
          }
          if (true) {
            if (true) {
              this.searchQuery = searchQuery;
              this.rndFiledMain = rndFiledMain;
            }
            if (false) {
              this.targetFile = targetFile;
            }
          }
        }
      }
      if (true) {
        if (true) {
          this.strNw = strNw;
          this.time = time;
          this.searArn = searArn;
          this.strNwDomain = strNwDomain;
          this.filedMain = filedMain;
          this.crmCalcResult = crmCalcResult;
          this.dataTree = dataTree;
        }
        if (false) {
          // this.manString = manString;
          // this.testStrNw = testStrNw;
          // this.mainStr = mainStr;
          this.arn = arn;
          this.iam = iam;
        }
      }
    }
  }
  let driveFilesGlobal = new DriveFiles(strNw, time);
  return driveFilesGlobal;
}

function cvObj(rows, headings, time)  {
  class ObjectConvertor {
    constructor(rows, headings, time) {
      // super(rows, time);
      this.rows = rows || this.strNw;
      this.headings = headings || ["file"];
      this.time = time || autoGlobe.functionRegistry.time;
      // console.log(
      //   formatTime(autoGlobe.functionRegistry.time) +
      //     "\nrows is !" +
      //     !this.rows +
      //     ", = " +
      //     this.rows[0] +
      //     "\nheadings is !" +
      //     !this.headings +
      //     ", = " +
      //     this.headings +
      //     "\ntime is !" +
      //     !this.time +
      //     ", = " +
      //     this.time,
      // );
      // this.temp = this.rows?.reduce(
      //   function (ctx, row) {
      //     ctx.objects.push(
      //       ctx.headings.reduce(function (item, heading, index) {
      //         item[heading] = row[index];
      //         return item;
      //       }, {}),
      //     );
      //     this.myObj = {};
      //     this.headings.forEach(function (heading, index) {
      //       this.myObj[heading] = [row][index];
      //     });
      //     return ctx;
      //   },
      //   {
      //     objects: [],
      //     headings,
      //   },
      // ).objects;
      // this.newObj = JSON.stringify(this.temp);
    };
    static newConvert(rows, headings, time) {
      // console.log(
      //   formatTime(autoGlobe.functionRegistry.time) +
      //     "\n" +
      //     arguments.callee.name +
      //     "\nrows is !" +
      //     !rows +
      //     ", = " +
      //     rows[0] +
      //     "\nheadings is !" +
      //     !headings +
      //     ", = " +
      //     headings +
      //     "\ntime is !" +
      //     !time +
      //     ", = " +
      //     time,
      // );
      var temp = rows.reduce(
        function (ctx, row) {
          ctx.objects.push(
            ctx.headings.reduce(function (item, heading, index) {
              item[heading] = row[index];
              return item;
            }, {}),
          );
          var myObj = {};
          headings.forEach(function (heading, index) {
            myObj[heading] = [row][index];
          });
          return ctx;
        },
        {
          objects: [],
          headings,
        },
      ).objects;
      return JSON.stringify(temp);
    }

    static newCRMCalc(func) {
      console.log(
        "boilerplate Help: line 232\ncrmCalc(func: " +
          func +
          ") ",
      );
      var appList = [];
      for (var key in globalThis) {
        if (typeof globalThis[key] == "function") {
          appList.push(key);
        }
      }
      var lowCapApp = appList.map(function (item) {
        return item.toLowerCase();
      });
      var lowCapFunc;
      if (Array.isArray(func)) {
        lowCapFunc = func.join("").toLowerCase().split(",");
      } else if (typeof func === "string" && func) {
        lowCapFunc = func.toLowerCase();
      }
      console.log(
        "\nlowCapFunc is !" +
          !lowCapFunc +
          ", = " +
          lowCapFunc,
      );
      var funFact;
      if (Array.isArray(lowCapFunc)) {
        funFact = lowCapApp.indexOf(lowCapFunc[0]);
      } else if (typeof lowCapFunc === "string" && lowCapFunc) {
        funFact = lowCapApp.indexOf(lowCapFunc);
      }
      return funFact;
    }
  }
  // let myObj = new ObjectConvertor(rows, headings, time);
  if (!headings) {
    let standObj = ObjectConvertor.newCRMCalc(rows);
    return standObj;
  }
  else {
    if (headings) {
      let newObj = ObjectConvertor.newConvert(rows, headings, time)
      return newObj
    }
  }
}

function vaURL(text){
  class ValidUrlResult {
    constructor(text) {
      // super();
      console.log(
        "\nValidUrlResult(text: " +
          text +
          ": " +
          typeof text +
          ")",
      );
      let resVRt = {};
      resVRt.protocol = "";
      resVRt.hostname = "";
      resVRt.pathname = "";
      resVRt.query =  "";
      resVRt.rndRes = [];
      resVRt.matches = "";
      resVRt.allMatches = "";
      // let resVRt = this.validatedResult;
      let resURx = "";
      let resXReg = "";
      let resTree = '';
      let rTFiled = "";
      let rTSheet = "";
      let rtVData = "";
      let rTVValues = "";
      let rTIVValues = "";
      let rTVTI = "";
      if (typeof text !== "string" || text?.length === 0 || typeof text?.getContent === "function" || typeof text?.evaluate === "function" || (text.trim().startsWith("<") && text.trim().endsWith(">"))) {
        console.log("No url string, string is Html, or string length is 0!\nreturning: ",resVRt)
      }
      else {
        resURx =
          /(https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*))|((?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*))/gi;
        resXReg = text.match(resURx);
        if (resXReg !== null) {
          resVRt.matches = resXReg;
        }
        console.log("matches = " + resVRt.matches);
        if (resVRt.matches.length === 0) {
          // this.searchLinkDrive = filesGlobal(text, autoGlobe.functionRegistry.time);
          // if (this.searchLinkDrive && this.searchLinkDrive.dataTree && this.searchLinkDrive.dataTree !== null && Array.isArray(this.searchLinkDrive.dataTree)) {
            resVRt.matches = resTree  //this.searchLinkDrive?.dataTree;
          // }
          console.log("matches to return = ", resVRt.matches);
          // if (this.searchLinkDrive?.filedMain) {
          if (rTFiled) {
            autoGlobe.functionRegistry.vidTree();
            rTSheet = autoGlobe.functionRegistry.getVideoList();
            rtVData = [];
            rTVValues = Object.values(rTSheet);
            rTVValues.forEach((val) => {
              rTIVValues = Object.values(val);
              rTIVValues.forEach((inV) => {
                rTVTI = autoGlobe.trueVfalse(inV);
                if (rTVTI) {
                  rtVData.push(inV);
                }
              });
            });
            // String(this.searchLinkDrive?.filedMain)?.forEach((fileUrl) => {
            Array(rTFiled)?.forEach((fileUrl) => {
              if (fileUrl && resVRt.rndRes.indexOf(fileUrl) === -1) {
                if (rtVData?.indexOf(fileUrl) !== -1) {
                  resVRt.rndRes.push(fileUrl);
                } 
                else {
                  resVRt.rndRes.push(fileUrl);
                  updateQuote(
                    JSON.stringify({
                      name: "videoSheet",
                      number: parseInt("001", 8),
                      videoid: fileUrl,
                      videodescription: text,
                    }),
                  );
                }
              }
            });
          }
        }
        console.log("rndRes = " + resVRt.rndRes);
        resVRt.allMatches = resVRt.matches ? resVRt.matches : resVRt.rndRes;
        console.log(`allMatches = matches ? [...${resVRt.allMatches}]`);
        let resTemp = "";
        let resProto = null;
        if (resVRt?.allMatches?.length > 0) {
          resTemp = {};
          resTemp.currentProtocol = "";
          resTemp.currentHostname = "";
          resTemp.currentPathname = "";
          resTemp.currentQuery = "";
          resVRt?.allMatches?.forEach((url) => {
            resProto = url.indexOf("://");
            let tempPE = resProto;
            let tempUCro = resTemp.currentProtocol;
            if (tempPE !== -1) {
              tempUCro = url.substring(0, tempPE + 3);
              url = url.substring(tempPE + 3);
              console.log("Hello from ValidUrlResult allMatches ProtocolEnd - " + url);
            }
            resTemp.currentProtocol = tempUCro;
            this.tempUrlResult = resTemp;
            resProto = tempPE;
            this.protocolEnd = resProto;
            let tempHostE = url.indexOf("/");
            let tempUCh = resTemp.currentHostname;
            let tempUPn = resTemp.currentPathname;
            if (tempHostE !== -1) {
              tempUCh = url.substring(0, tempHostE);
              tempUPn = url.substring(tempHostE);
            } 
            else {
              tempUCh = url;
              console.log("Hello from ValidUrlResult allMatches currentHostName - " + url);
            }
            resTemp.currentPathname = tempUPn;
            this.tempUrlResult = resTemp;
            resTemp.currentHostname = tempUCh;
            this.tempUrlResult = resTemp;
            this.hostnameEnd = tempHostE;
            let tempQ = resVRt.pathname.indexOf("?");
            this.queryStart = tempQ;
            let tempCQ = resTemp.currentQuery;
            let tempVRPh = resVRt.pathname;
            let tempCh = resTemp.currentPathname;
            if (tempQ !== -1) {
              tempCQ = tempVRPh.substring(tempQ);
              this.currentQuery = tempCQ;
              tempCh = tempVRPh.substring(0, tempQ);
              this.currentPathname = tempCh;
            }
            resVRt.pathname = tempVRPh;
            this.validatedResult = resVRt;
            let tempHNX =
              /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]+$|^localhost$/;
            this.hostnameRegex = tempHNX;
            let tempVRP = resVRt.protocol;
            let tempVRh = resVRt.hostname;
            let tempVRQ = resVRt.query;
            let tempURcQ = resTemp.currentQuery;
            let tempVRUrl = resVRt.url;
            if (tempUCh && tempHNX.test(tempUCh)) {
              if (tempUCro && tempUCh) {
                tempVRP = tempUCro;
                tempVRh = tempUCh;
                tempVRPh = tempUPn;
                tempVRQ = tempURcQ;
                tempVRUrl =
                  tempUCro +
                  tempUCh +
                  tempUPn +
                  tempURcQ;
              }
            }
            resTemp.currentHostname = tempUCh;
            resTemp.currentProtocol = tempUCro;
            resVRt.protocol = tempVRP;
            resVRt.hostname = tempVRh;
            resVRt.pathname = tempVRPh;
            resTemp.currentPathname = tempUPn;
            resVRt.query = tempVRQ;
            resTemp.currentQuery = tempURcQ;
            resVRt.url = tempVRUrl;
            if (true) {
              if (resProto) {
                this.protocolEnd = resProto;
              }
            }
          });
          if (true) {
            if (resTemp) {
              this.tempUrlResult = resTemp;
            }
          }
        }
        if (true) {
          if (true) {
            this.validatedResult = resVRt;
          }
          if (false) {
            this.urlRegex = resURx;
          }
          if (resXReg) {
            this.regxRes = resXReg;
          }
        }
      }
      if (true) {
        if (true) {
          this.text = text;
          this.validatedResult = resVRt;
          this.dataTree = resTree;
          this.filedMain = rTFiled;
        }
        if (false) {
          this.vidSheetVals = rTSheet;
          this.vidData = rtVData;
          this.vidVals = rTVValues;
          this.inVVals = rTIVValues;
          this.truInv = rTVTI;
        }
      }
    }
  }
  let finRes = new ValidUrlResult(text);
  return finRes;
}


let autoGlobe = freqP()
// console.log(autoGlobe.globalThis[autoGlobe.argsX[0]].apply(this, autoGlobe.content));
    // Set some global variables
autoGlobe.functionRegistry.initialize();
autoGlobe.functionRegistry.startProcessTimer();

let geneicType = function (e) {
  let data = false;
  let base = false;
  let dataOR = false;
  let executed = autoGlobe.executed;
  if (e && ((typeof e === "object" &&  Object.keys(e).length > 0) || (typeof e === "string" && String(e).length > 0))) {
    data = funcHandle(e);
    let handles = false; 
    let exampleObjectType = {
      a: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[0] : "String",
      b: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[1] : 123,
      c: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[3] : ["String"],
    };
    let chopSort = data
    ?.argsObject?.args?.sort((a,b) => {
        let i = Math.random()
        let tSorted = a;
        let zSorted = b;
        if (i < .3) {
          return zSorted - tSorted
        }
        else {
          if (i > .3 && i < .5 ) {
            return tSorted - zSorted
          }
          else {
            if (i > .5 && i < .8) {
              return zSorted
            }
            else {
              if (i > .8) {
                return tSorted
              }
            }
          }
        }
      }).filter((val) => {
          if (String(val).indexOf(exampleObjectType.a) > -1) {
            return val === exampleObjectType.a
            // exampleObjectType.a = val;
          }
        });
    let eQueryObject = exampleObjectType;
    let i = Math.random();
    while (i >= .4 || i < .2) {
      i = Math.random();
    }
    let l = 1;
    for (i,l;i<l;i++) {
      if (i < .4) {
        if (e && e.parameter && e.parameter.action && e.parameter.action === "getData") {
          return handleRequest(e);
        }
        else {
          if (e && e.parameter && e.parameter.action && e.parameter.action === "getDe") {
            return wwwDe(e);
          }
        }
        // let tempObj = funcHandle(e);
        // handles =  tempObj
        // console.log("handles = " + JSON.stringify(handles), executed++);
        // console.log("event; FuncHandle returned: data = " + JSON.stringify(data), autoGlobe.executed++);
        if ((data?.argsObject?.func?.length === 0 && data?.argsObject?.args?.length === 0) || (data?.funcUno?.length === 0 && data?.funcDos?.length === 0)) {
          console.log(typeof data + " | event; FuncHandle returned: data?.argsObject?.func = " + JSON.stringify(data?.argsObject?.func), autoGlobe.executed++);
          base = data.argsObject?.res || data?.mapArr || false;
          // base = data;
        }
        else {
          if (data?.tempObj?.argsObject?.app?.length === 0) {
            console.log(typeof data + " | event; FuncHandle returned: data?.tempObj?.argsObject?.app = " + JSON.stringify(data?.tempObj?.argsObject?.app), autoGlobe.executed++);
            base = data?.tempObj?.argsObject?.index?.res || false
          }
          else {
            console.log(typeof data + " | event; FuncHandle returned: data = " + JSON.stringify(data?.argsObject?.func || data?.argsObject?.res || data?.tempObj?.argsObject?.app), autoGlobe.executed++);
            base = data?.argsObject?.func|| data?.argsObject?.res || data?.tempObj?.argsObject?.app || data?.argsObject?.mCDN || data?.tempObj || false;
            // base = misStCx(data.funcUno + "," + data.funcDos)?.argsObject.res;
            if (!base) {
              if (data && (data?.funcUno && data?.funcDos)) {
                base = createFunctionResult(data?.funcUno, data?.funcDos);
              }
              else {
                if (data && (data?.funcUno && !data?.funcDos)) {
                  base = createFunctionResult(data?.funcUno);
                } 
                else {
                  if (data && (!data?.funcUno && data?.funcDos)) {
                    base = createFunctionResult(false, data?.funcDos);
                  }  
                  else {
                    base = createFunctionResult(data);
                  }
                } 
              }
            }
          }
        }
        if (typeof base === "string") {
          if (String(base).length > 0) {
            // handles = createFunctionResult(base);
            dataOR = globalHandleGetData(base);
            return dataOR
          }
          else {
            return {payload: base}
          }
        }
        else {
          if (Array.isArray(base)) {
            if (base.length !== 0) {
              // handles = createFunctionResult(base);
              dataOR = globalHandleGetData(base);
              return dataOR
            }
            else {
              return {payload: base}
            }
          }
          else {
            if (typeof base === "object" && !Array.isArray(base)) {
              if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
                dataOR = globalHandleGetData(base);
                return dataOR
              }
              else {
                return {payload: base}
              }
            }
            else {
              data = funcHandle(eQueryObject);
              console.log("data = " + JSON.stringify(data), executed++);
              if (data?.funcUno?.length === 0 && data?.funcDos?.length === 0) {
                base = data;
              }
              else {
                base = misStC(data.funcUno + "," + data.funcDos)?.argsObject.res;
              }
              if (typeof base === "string") {
                if (String(base).length > 0) {
                  dataOR = globalHandleGetData(base);
                  return dataOR
                }
                else {
                  return {payload: base}
                }
              }
              else {
                if (Array.isArray(base)) {
                  if (base.length !== 0) {
                    dataOR = globalHandleGetData(base);
                    return dataOR
                  }
                  else {
                    return {payload: base}
                  }
                }
                else {
                  if (typeof base === "object" && !Array.isArray(base)) {
                    if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
                      dataOR = globalHandleGetData(base);
                      return dataOR
                    }
                    else {
                      return {payload: base}
                    }
                  }
                  else {
                    base = misStC(Array(["myFileJS"] + "," + [encodeURIComponent(rndWord())]))?.argsObject.res;
                    if (typeof base === "string") {
                      if (String(base).length > 0) {
                        dataOR = globalHandleGetData(base);
                        return dataOR
                      }
                      else {
                        return {payload: base}
                      }
                    }
                    else {
                      if (Array.isArray(base)) {
                        if (base.length !== 0) {
                          dataOR = globalHandleGetData(base);
                          return dataOR
                        }
                        else {
                          return {payload: base}
                        }
                      }
                      else {
                        if (typeof base === "object" && !Array.isArray(base)) {
                          if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
                            dataOR = globalHandleGetData(base);
                            return dataOR
                          }
                          else {
                            return {payload: base}
                          }
                        }
                        else {
                          data = funcHandle(eQueryObject);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  else {
    let reSorted = autoGlobe.functionRegistry.proSort();
    data = reSorted[Math.floor(Math.random() * Math.floor(reSorted.length))];
    // let pSort = [];
    // while (pSort.length === 0) {
    //   let varRnd = new AutoParams().numVarRnd;
    //   let rndCustomer = autoGlobe.customOrder[varRnd];
    //   // console.log("Hello from new AutoParams().numVarRnd - " + rndCustomer);
    //   let customGroup = autoGlobe.functionRegistry.fileList.map((customerWk1) => {
    //     let bl = ["driveManager","folderManager","formsUrls","matchManager","validateFiles","searchUrlsTree","validateFolders","validGroup","gsFiles","gsFParams","mis","misSt","wwAccess","vidFactor","testlt","seoYoutube","resolveParams","paramVals","funcHandle","handleGetData"]; 
    //     let sblx = [customerWk1];
    //     bl.forEach((s) => {
    //       if (sblx.indexOf(String(s)) > -1) {
    //         sblx.pop()
    //       }
    //     })
    //     if (sblx.length > 0) {
    //       sblx.map((customerWk2) => {
    //         if (String(customerWk2).indexOf(rndCustomer) === 0) {
    //           // console.log("Hello from autoGlobe.functionRegistry.fileList - " + customerWk2);
    //           return autoGlobe.functionRegistry.fileList.indexOf(customerWk2)
    //         }
    //       })
    //       return sblx[0]
    //     }
    //   }).filter((isIn) => {
    //     return isIn != null
    //   });
    //   // console.log("These is the customGroup", customGroup);
    //   pSort = customGroup.sort((a,b) => {
    //     let i = Math.random()
    //     let tSorted = a;
    //     let zSorted = b;
    //     if ((i > .3 && i < .5) || (i < .3)) {
    //       return zSorted - tSorted
    //     }
    //     else {
    //       i = Math.random()
    //       if ((i > .8) || (i < .3)) {
    //         return tSorted - zSorted
    //       }
    //       else {
    //         i = Math.random()
    //         if ((i > .5 && i < .8)) {
    //           return zSorted
    //         }
    //         else {
    //           i = Math.random()
    //           if ((i > .5 && i < .8) || (i > .3 && i < .5)) {
    //             return tSorted
    //           }
    //         }
    //       }
    //     }
    //   })
    // }
    // console.log("These is the sorted customGroup", pSort);
    // let misStCallParameters = null
    // if (tempObj?.parameters) {
    //   misStCallParameters = Array(tempObj?.name,tempObj?.parameters)
    // }
    // else {
    //   misStCallParameters = tempObj?.name
    // }
    // misStC(Array(tempObj?.name,tempObj?.parameters));
    // base = misStC(data.funcUno + "," + data.funcDos)?.argsObject.res;
    // console.log("What is type of base variable ", typeof base);
    // if (typeof base === "string") {
    //   if (String(base).length > 0) {
    //     dataOR = globalHandleGetData(base);
    //     return dataOR
    //   }
    //   else {
    //     return {payload: base}
    //   }
    // }
    // else {
    //   if (Array.isArray(base)) {
    //     if (base.length !== 0) {
    //       dataOR = globalHandleGetData(base);
    //       return dataOR
    //     }
    //     else {
    //       return {payload: base}
    //     }
    //   }
    //   else {
    //     if (typeof base === "object") {
    //       if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
    //         dataOR = globalHandleGetData(base);
    //         return dataOR
    //       }
    //       else {
    //         return {payload: base}
    //       }
    //     }
    //     else {
    //       data = funcHandle();
    //     }
    //   }
    // }
    let handles = false; 
    let exampleObjectType = {
      a: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[0] : "String",
      b: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[1] : 123,
      c: Array.isArray(data?.funcDos) && data?.funcDos.length > 0 ? data?.funcDos[3] : ["String"],
    };
    let chopSort = data
    ?.argsObject?.args?.sort((a,b) => {
        let i = Math.random()
        let tSorted = a;
        let zSorted = b;
        if (i < .3) {
          return zSorted - tSorted
        }
        else {
          if (i > .3 && i < .5 ) {
            return tSorted - zSorted
          }
          else {
            if (i > .5 && i < .8) {
              return zSorted
            }
            else {
              if (i > .8) {
                return tSorted
              }
            }
          }
        }
      }).filter((val) => {
          if (String(val).indexOf(exampleObjectType.a) > -1) {
            return val === exampleObjectType.a
            // exampleObjectType.a = val;
          }
        });
    let eQueryObject = exampleObjectType;
    let i = Math.random();
    while (i >= .4 || i < .2) {
      i = Math.random();
    }
    let l = 1;
    for (i,l;i<l;i++) {
      if (i < .4) {
        if (!e) {
          if (i < .2) {
            base = globalThis["myFileJS"]?.apply(this, [rndWord()]);
          }
          else {
            if (false) {
              eQueryObject = {
                parameter: {
                  q: data?.argsObject?.func + "," + data?.argsObject?.args,
                }
              };
            }
            if (true) {
              let queD = autoGlobe.domainSheetVals[Math.floor(Math.random() * Math.floor(autoGlobe.domainSheetVals.length))]["Domain"];
              let queP = autoGlobe.vidSheetVals[Math.floor(Math.random() * Math.floor(autoGlobe.vidSheetVals.length))]["Description"];
              eQueryObject = {parameter: {q: [queD, queP][Math.floor(Math.random() * Math.floor(2))]}};
              handles = startRenderer(eQueryObject);
              data = handles;
                // {
                // argsObject: handles
                  // {
                  //   func: handles.funcUno,
                  //   args: handles.funcDos,
                  //   res: handles.funcUno + "," + handles.funcDos,
                  // }
                // } //,String(handles.funcDos);
              let dataErrors = data?.allErrors;
              let dataFunc = data?.argsObject?.func;
              let dataArgs = data?.argsObject?.args;
              let dataRes = data?.argsObject?.res;
            }
            if ((data?.argsObject?.func?.length === 0 && data?.argsObject?.args?.length === 0) || (data?.funcUno?.length === 0 && data?.funcDos?.length === 0)) {
              console.log(typeof data + " | event; FuncHandle returned: data?.argsObject?.func = " + JSON.stringify(data?.argsObject?.func), autoGlobe.executed++);
              base = data?.argsObject?.res;
            }
            else {
              if (data?.tempObj?.argsObject?.app?.length === 0) {
                console.log(typeof data + " | event; FuncHandle returned: data?.tempObj?.argsObject?.app = " + JSON.stringify(data?.tempObj?.argsObject?.app), autoGlobe.executed++);
                base = data?.tempObj?.argsObject?.index?.res
              }
              else {
                console.log(typeof data + " | event; FuncHandle returned: data = " + JSON.stringify(data?.argsObject?.func || data?.argsObject?.res || data?.tempObj?.argsObject?.app), autoGlobe.executed++);
                base = data?.argsObject?.func || data?.argsObject?.res || data?.pLData?.argsObject?.res || data?.pLData?.data?.app || data?.tempObj?.argsObject?.app || data?.mCDN || data?.argsObject?.mCDN || data?.mIndex || data?.pLData?.hardUrl || data?.tempObj;
                if (!base) {
                  if (data && data?.argsObject && (data?.argsObject["func"] && data?.argsObject["args"])) {
                    base = createFunctionResult(data?.argsObject["func"], data?.argsObject["args"]);
                  }
                  else {
                    if (data && data?.argsObject && (data?.argsObject["func"] && !data?.argsObject["args"])) {
                      base = createFunctionResult(data?.argsObject["func"]);
                    } 
                    else {
                      if (data && data?.argsObject && (!data?.argsObject["func"] && data?.argsObject["args"])) {
                        base = createFunctionResult(false, data?.argsObject["args"]);
                      }  
                      else {
                        base = createFunctionResult(data);
                      }
                    } 
                  }
                }
                // let funcD = autoP.resolvedArgs.length > 0?  autoP.resolvedArgs:data.funcDos;
                // base = new RawFuncResult(funcU, funcD).rawFuncResult;
              }
            }
          }
          // if (typeof base === "string") {
          //   if (String(base).length > 0) {
          //     dataOR = globalHandleGetData(base);
          //     return dataOR
          //   }
          //   else {
          //     return {payload: base}
          //   }
          // }
          // else {
          //   if (Array.isArray(base)) {
          //     if (base.length !== 0) {
          //       dataOR = globalHandleGetData(base);
          //       return dataOR
          //     }
          //     else {
          //       return {payload: base}
          //     }
          //   }
          //   else {
          //     if (typeof base === "object" && !Array.isArray(base)) {
          //       if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
          //         dataOR = globalHandleGetData(base);
          //         return dataOR
          //       }
          //       else {
          //         return {payload: base}
          //       }
          //     }
              // else {
                // eQueryObject = {parameter: {q: "sigma"}}
                // data = funcHandle(eQueryObject);
                // console.log("data = " + JSON.stringify(data), executed++);
                // if (data?.funcUno?.length === 0 && data?.funcDos?.length === 0) {
                //   base = data;
                // }
                // else {
                //   base = misStC(data.funcUno + "," + data.funcDos)?.argsObject.res;
                // }
                if (typeof base === "string") {
                  if (String(base).length > 0) {
                    // handles = createFunctionResult(base);
                    dataOR = globalHandleGetData(base);
                    // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                    // let renderIt =
                    return dataOR
                  }
                  else {
                    return {payload: base}
                  }
                }
                else {
                  if (Array.isArray(base)) {
                    if (base.length !== 0) {
                      // handles = createFunctionResult(base);
                      dataOR = globalHandleGetData(base);
                      // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                      return dataOR
                    }
                    else {
                      return {payload: base}
                    }
                  }
                  else {
                    if (typeof base === "object" && !Array.isArray(base)) {
                      if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
                        dataOR = globalHandleGetData(base);
                        console.log()
                        // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                        return dataOR
                      }
                      else {
                        return {payload: base}
                      }
                    }
                    else {
                      let uItems = autoGlobe.uniqueItemArray();
                      let uiCos = autoGlobe.uniqueCoArray();
                      let noSearch = uItems[Math.floor(Math.random() * Object.keys(uItems.length).length)].Description;
                      let unSearch = uiCos[Math.floor(Math.random() * Object.keys(uItems.length).length)].title;
                      let uhUh = Array(noSearch,unSearch)[Math.floor(Math.random() * 2)];
                      base = misStC(Array(["myFileJS"] + "," + [encodeURIComponent(uhUh)]))?.argsObject.res;
                      if (typeof base === "string") {
                        if (String(base).length > 0) {
                          dataOR = globalHandleGetData(base);
                          // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                          return dataOR
                        }
                        else {
                          return {payload: base}
                        }
                      }
                      else {
                        if (Array.isArray(base)) {
                          if (base.length !== 0) {
                            dataOR = globalHandleGetData(base);
                            // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                            return dataOR
                          }
                          else {
                            return {payload: base}
                          }
                        }
                        else {
                          if (typeof base === "object" && !Array.isArray(base)) {
                            if ((base !== null && Object.keys(base).length > 0) && (!base?.myVar || !base?.myNewArr || !base?.name || !Object.keys(base)[0]?.rndTitle || typeof Object.keys(base)[0] !== "number")) {
                              dataOR = globalHandleGetData(base);
                              // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
                              return dataOR
                            }
                            else {
                              return {payload: base}
                            }
                          }
                          else {
                            data = funcHandle(eQueryObject);
                          }
                        }
                      }
                    }
                  }
                }
              // }
            // }
          // }
        }
      }
    }
  }
  // let handles = null; 
  // let exampleObjectType = {
  //   a: Array.isArray(data?.funcDos)? data?.funcDos[0] : "String",
  //   b: Array.isArray(data?.funcDos)? data?.funcDos[1] : 123,
  //   c: Array.isArray(data?.funcDos)? data?.funcDos[3] : ["String"],
  // };
  // let chopSort = data
  // ?.argsObject?.args?.sort((a,b) => {
  //     let i = Math.random()
  //     let tSorted = a;
  //     let zSorted = b;
  //     if (i < .3) {
  //       return zSorted - tSorted
  //     }
  //     else {
  //       if (i > .3 && i < .5 ) {
  //         return tSorted - zSorted
  //       }
  //       else {
  //         if (i > .5 && i < .8) {
  //           return zSorted
  //         }
  //         else {
  //           if (i > .8) {
  //             return tSorted
  //           }
  //         }
  //       }
  //     }
  //   }).filter((val) => {
  //       if (String(val).indexOf(exampleObjectType.a) > -1) {
  //         return val === exampleObjectType.a
  //         // exampleObjectType.a = val;
  //       }
  //     });
  // let eQueryObject = exampleObjectType;
  // let i = Math.random();
  // while (i >= .4 || i < .2) {
  //   i = Math.random();
  // }
  // let l = 1;
  // for (i,l;i<l;i++) {
  //   if (i < .4) {
  //     if (!e) {
  //       if (i < .2) {
  //         base = globalThis["myFileJS"]?.apply(this, [rndWord()]);
  //       }
  //       else {
  //         if (false) {
  //           eQueryObject = {
  //             parameter: {
  //               q: data?.argsObject?.func + "," + data?.argsObject?.args,
  //             }
  //           };
  //         }
  //         if (true) {
  //           eQueryObject = {parameter: {q: autoGlobe.domainSheetVals[Math.floor(Math.random() * Math.floor(autoGlobe.domainSheetVals.length))]["Domain"]}}
  //           handles = startRenderer(eQueryObject);
  //           data = 
  //             {
  //              argsObject: handles
  //               // {
  //               //   func: handles.funcUno,
  //               //   args: handles.funcDos,
  //               //   res: handles.funcUno + "," + handles.funcDos,
  //               // }
  //             } //,String(handles.funcDos);
  //           let dataErrors = data?.allErrors;
  //           let dataFunc = data?.argsObject?.func;
  //           let dataArgs = data?.argsObject?.args;
  //           let dataRes = data?.argsObject?.res;
  //         }
  //         if ((data?.argsObject?.func?.length === 0 && data?.argsObject?.args?.length === 0) || (data?.funcUno?.length === 0 && data?.funcDos?.length === 0)) {
  //           console.log(typeof data + " | event; FuncHandle returned: data?.argsObject?.func = " + JSON.stringify(data?.argsObject?.func), autoGlobe.executed++);
  //           base = data?.argsObject?.res;
  //         }
  //         else {
  //           if (data?.tempObj?.argsObject?.app?.length === 0) {
  //             console.log(typeof data + " | event; FuncHandle returned: data?.tempObj?.argsObject?.app = " + JSON.stringify(data?.tempObj?.argsObject?.app), autoGlobe.executed++);
  //             base = data?.tempObj?.argsObject?.index?.res
  //           }
  //           else {
  //             console.log(typeof data + " | event; FuncHandle returned: data = " + JSON.stringify(data?.argsObject?.func || data?.argsObject?.res || data?.tempObj?.argsObject?.app), autoGlobe.executed++);
  //             base = data?.argsObject?.func || data?.argsObject?.res || data?.tempObj?.argsObject?.app || data?.argsObject?.mCDN || data?.tempObj;
  //             if (!base) {
  //               if (data && data?.argsObject && (data?.argsObject["func"] && data?.argsObject["args"])) {
  //                 base = createFunctionResult(data?.argsObject["func"], data?.argsObject["args"]);
  //               }
  //               else {
  //                 if (data && data?.argsObject && (data?.argsObject["func"] && !data?.argsObject["args"])) {
  //                   base = createFunctionResult(data?.argsObject["func"]);
  //                 } 
  //                 else {
  //                   if (data && data?.argsObject && (!data?.argsObject["func"] && data?.argsObject["args"])) {
  //                     base = createFunctionResult(false, data?.argsObject["args"]);
  //                   }  
  //                   else {
  //                     base = createFunctionResult(data);
  //                   }
  //                 } 
  //               }
  //             }
  //             // let funcD = autoP.resolvedArgs.length > 0?  autoP.resolvedArgs:data.funcDos;
  //             // base = new RawFuncResult(funcU, funcD).rawFuncResult;
  //           }
  //         }
  //       }
  //       // if (typeof base === "string") {
  //       //   if (String(base).length > 0) {
  //       //     dataOR = globalHandleGetData(base);
  //       //     return dataOR
  //       //   }
  //       //   else {
  //       //     return {payload: base}
  //       //   }
  //       // }
  //       // else {
  //       //   if (Array.isArray(base)) {
  //       //     if (base.length !== 0) {
  //       //       dataOR = globalHandleGetData(base);
  //       //       return dataOR
  //       //     }
  //       //     else {
  //       //       return {payload: base}
  //       //     }
  //       //   }
  //       //   else {
  //       //     if (typeof base === "object" && !Array.isArray(base)) {
  //       //       if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
  //       //         dataOR = globalHandleGetData(base);
  //       //         return dataOR
  //       //       }
  //       //       else {
  //       //         return {payload: base}
  //       //       }
  //       //     }
  //           // else {
  //             // eQueryObject = {parameter: {q: "sigma"}}
  //             // data = funcHandle(eQueryObject);
  //             // console.log("data = " + JSON.stringify(data), executed++);
  //             // if (data?.funcUno?.length === 0 && data?.funcDos?.length === 0) {
  //             //   base = data;
  //             // }
  //             // else {
  //             //   base = misStC(data.funcUno + "," + data.funcDos)?.argsObject.res;
  //             // }
  //             if (typeof base === "string") {
  //               if (String(base).length > 0) {
  //                 // handles = createFunctionResult(base);
  //                 dataOR = globalHandleGetData(base);
  //                 // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                 // let renderIt =
  //                 return dataOR
  //               }
  //               else {
  //                 return {payload: base}
  //               }
  //             }
  //             else {
  //               if (Array.isArray(base)) {
  //                 if (base.length !== 0) {
  //                   // handles = createFunctionResult(base);
  //                   dataOR = globalHandleGetData(base);
  //                   // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                   return dataOR
  //                 }
  //                 else {
  //                   return {payload: base}
  //                 }
  //               }
  //               else {
  //                 if (typeof base === "object" && !Array.isArray(base)) {
  //                   if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
  //                     dataOR = globalHandleGetData(base);
  //                     console.log()
  //                     // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                     return dataOR
  //                   }
  //                   else {
  //                     return {payload: base}
  //                   }
  //                 }
  //                 else {
  //                   let uItems = autoGlobe.uniqueItemArray();
  //                   let uiCos = autoGlobe.uniqueCoArray();
  //                   let noSearch = uItems[Math.floor(Math.random() * Object.keys(uItems.length).length)].Description;
  //                   let unSearch = uiCos[Math.floor(Math.random() * Object.keys(uItems.length).length)].title;
  //                   let uhUh = Array(noSearch,unSearch)[Math.floor(Math.random() * 2)];
  //                   base = misStC(Array(["myFileJS"] + "," + [encodeURIComponent(uhUh)]))?.argsObject.res;
  //                   if (typeof base === "string") {
  //                     if (String(base).length > 0) {
  //                       dataOR = globalHandleGetData(base);
  //                       // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                       return dataOR
  //                     }
  //                     else {
  //                       return {payload: base}
  //                     }
  //                   }
  //                   else {
  //                     if (Array.isArray(base)) {
  //                       if (base.length !== 0) {
  //                         dataOR = globalHandleGetData(base);
  //                         // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                         return dataOR
  //                       }
  //                       else {
  //                         return {payload: base}
  //                       }
  //                     }
  //                     else {
  //                       if (typeof base === "object" && !Array.isArray(base)) {
  //                         if ((base !== null && Object.keys(base).length > 0) && (!base?.myVar || !base?.myNewArr || !base?.name || !Object.keys(base)[0]?.rndTitle || typeof Object.keys(base)[0] !== "number")) {
  //                           dataOR = globalHandleGetData(base);
  //                           // let organizeIt = new Renderer("<div>Hello World!</div>", dataOR.pL.data,dataOR.title);
  //                           return dataOR
  //                         }
  //                         else {
  //                           return {payload: base}
  //                         }
  //                       }
  //                       else {
  //                         data = funcHandle(eQueryObject);
  //                       }
  //                     }
  //                   }
  //                 }
  //               }
  //             }
  //           // }
  //         // }
  //       // }
  //     }
  //     else {
  //       if (e && e.parameter && e.parameter.action && e.parameter.action === "getData") {
  //         return handleRequest(e);
  //       }
  //       else {
  //         if (e && e.parameter && e.parameter.action && e.parameter.action === "getDe") {
  //           return wwwDe(e);
  //         }
  //       }
  //       // let tempObj = funcHandle(e);
  //       // handles =  tempObj
  //       // console.log("handles = " + JSON.stringify(handles), executed++);
  //       // console.log("event; FuncHandle returned: data = " + JSON.stringify(data), autoGlobe.executed++);
  //       if ((data?.argsObject?.func?.length === 0 && data?.argsObject?.args?.length === 0) || (data?.funcUno?.length === 0 && data?.funcDos?.length === 0)) {
  //         console.log(typeof data + " | event; FuncHandle returned: data?.argsObject?.func = " + JSON.stringify(data?.argsObject?.func), autoGlobe.executed++);
  //         base = data?.argsObject?.res;
  //         // base = data;
  //       }
  //       else {
  //         if (data?.tempObj?.argsObject?.app?.length === 0) {
  //           console.log(typeof data + " | event; FuncHandle returned: data?.tempObj?.argsObject?.app = " + JSON.stringify(data?.tempObj?.argsObject?.app), autoGlobe.executed++);
  //           base = data?.tempObj?.argsObject?.index?.res
  //         }
  //         else {
  //           console.log(typeof data + " | event; FuncHandle returned: data = " + JSON.stringify(data?.argsObject?.func || data?.argsObject?.res || data?.tempObj?.argsObject?.app), autoGlobe.executed++);
  //           base = data?.argsObject?.func|| data?.argsObject?.res || data?.tempObj?.argsObject?.app || data?.argsObject?.mCDN || data?.tempObj;
  //           // base = misStCx(data.funcUno + "," + data.funcDos)?.argsObject.res;
  //           if (!base) {
  //             if (data && (data?.funcUno && data?.funcDos)) {
  //               base = createFunctionResult(data?.funcUno, data?.funcDos);
  //             }
  //             else {
  //               if (data && (data?.funcUno && !data?.funcDos)) {
  //                 base = createFunctionResult(data?.funcUno);
  //               } 
  //               else {
  //                 if (data && (!data?.funcUno && data?.funcDos)) {
  //                   base = createFunctionResult(false, data?.funcDos);
  //                 }  
  //                 else {
  //                   base = createFunctionResult(data);
  //                 }
  //               } 
  //             }
  //           }
  //         }
  //       }
  //       if (typeof base === "string") {
  //         if (String(base).length > 0) {
  //           // handles = createFunctionResult(base);
  //           dataOR = globalHandleGetData(base);
  //           return dataOR
  //         }
  //         else {
  //           return {payload: base}
  //         }
  //       }
  //       else {
  //         if (Array.isArray(base)) {
  //           if (base.length !== 0) {
  //             // handles = createFunctionResult(base);
  //             dataOR = globalHandleGetData(base);
  //             return dataOR
  //           }
  //           else {
  //             return {payload: base}
  //           }
  //         }
  //         else {
  //           if (typeof base === "object" && !Array.isArray(base)) {
  //             if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
  //               dataOR = globalHandleGetData(base);
  //               return dataOR
  //             }
  //             else {
  //               return {payload: base}
  //             }
  //           }
  //           else {
  //             data = funcHandle(eQueryObject);
  //             console.log("data = " + JSON.stringify(data), executed++);
  //             if (data?.funcUno?.length === 0 && data?.funcDos?.length === 0) {
  //               base = data;
  //             }
  //             else {
  //               base = misStC(data.funcUno + "," + data.funcDos)?.argsObject.res;
  //             }
  //             if (typeof base === "string") {
  //               if (String(base).length > 0) {
  //                 dataOR = globalHandleGetData(base);
  //                 return dataOR
  //               }
  //               else {
  //                 return {payload: base}
  //               }
  //             }
  //             else {
  //               if (Array.isArray(base)) {
  //                 if (base.length !== 0) {
  //                   dataOR = globalHandleGetData(base);
  //                   return dataOR
  //                 }
  //                 else {
  //                   return {payload: base}
  //                 }
  //               }
  //               else {
  //                 if (typeof base === "object" && !Array.isArray(base)) {
  //                   if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
  //                     dataOR = globalHandleGetData(base);
  //                     return dataOR
  //                   }
  //                   else {
  //                     return {payload: base}
  //                   }
  //                 }
  //                 else {
  //                   base = misStC(Array(["myFileJS"] + "," + [encodeURIComponent(rndWord())]))?.argsObject.res;
  //                   if (typeof base === "string") {
  //                     if (String(base).length > 0) {
  //                       dataOR = globalHandleGetData(base);
  //                       return dataOR
  //                     }
  //                     else {
  //                       return {payload: base}
  //                     }
  //                   }
  //                   else {
  //                     if (Array.isArray(base)) {
  //                       if (base.length !== 0) {
  //                         dataOR = globalHandleGetData(base);
  //                         return dataOR
  //                       }
  //                       else {
  //                         return {payload: base}
  //                       }
  //                     }
  //                     else {
  //                       if (typeof base === "object" && !Array.isArray(base)) {
  //                         if (base !== null && Object.keys(base).length > 0 && !base?.myVar && !base?.myNewArr && !Object.keys(base)[0]?.rndTitle && typeof Object.keys(base)[0] !== "number") {
  //                           dataOR = globalHandleGetData(base);
  //                           return dataOR
  //                         }
  //                         else {
  //                           return {payload: base}
  //                         }
  //                       }
  //                       else {
  //                         data = funcHandle(eQueryObject);
  //                       }
  //                     }
  //                   }
  //                 }
  //               }
  //             }
  //           }
  //         }
  //       }
  //     }
  //   }
  //   else {
  //     if (i > .3 && i < .7) {
  //       if (!e) {
  //         if (i > .4 && i < .6) {
  //           return globalThis[autoGlobe.argsX[0]].apply(this, autoGlobe.content);
  //         }
  //         else {
  //           eQueryObject = {
  //             parameter: {
  //               action:"getData"
  //             }
  //           };
  //           if (eQueryObject && eQueryObject.parameter && eQueryObject.parameter.action === "getData") {
  //             return handleRequest(eQueryObject);
  //           }
  //         }
  //       }
  //       else {
  //         if (e && e.parameter && e.parameter.action && e.parameter.action === "getData") {
  //           return handleRequest(e);
  //         }
  //         else {
  //           if (e && e.parameter && e.parameter.action && e.parameter.action === "getDe") {
  //             return wwwDe(e);
  //           }
  //         }
  //         let tempObj = funcHandle(e);
  //         handles =  tempObj
  //         console.log("handles = " + handles, executed++);
  //         if (handles.funcUno.length === 0 && handles.funcDos.length === 0) {
  //           base = handles;
  //         }
  //         else {
  //           let funcU = handles.funcUno;
  //           let funcD = handles.funcDos;
  //           base = createFunctionResult(funcU, funcD);
  //         }
  //       }
  //     }
  //     else {
  //       if (i > .6) {
  //         if (!e) {
  //           if (i > .8) {
  //             base = globalThis[autoGlobe.argsX[0]].apply(this, autoGlobe.content);
  //           }
  //           else {
  //             eQueryObject = {
  //               parameter: {
  //                 file: autoGlobe.functionRegistry.htmlArray[Math.floor(Math.random() * autoGlobe.functionRegistry.htmlArray.length)]
  //               }
  //             };
  //             let tempObj = funcHandle(eQueryObject);
  //             handles =  tempObj
  //             console.log("handles = " + handles, executed++);
  //             if (handles.funcUno.length === 0 && handles.funcDos.length === 0) {
  //               base = handles;
  //             }
  //             else {
  //               let funcU = handles.funcUno;
  //               let funcD = handles.funcDos;
  //               base = createFunctionResult(funcU, funcD);
  //             }
  //           }
  //           if (base && !base?.myVar || ((base && base[0]) && (!base[0]?.rndTitle || typeof base[0] !== "number")) || [base].length !== 0) {
  //             dataOR = globalHandleGetData(base);
  //             return dataOR
  //           }
  //           else {
  //             return {payload: base}
  //           }
  //         }
  //         else {
  //           if (e && e.parameter && e.parameter.action && e.parameter.action === "getData") {
  //             return handleRequest(e);
  //           }
  //           else {
  //             if (e && e.parameter && e.parameter.action && e.parameter.action === "getDe") {
  //               return wwwDe(e);
  //             }
  //           }
  //           let tempObj = funcHandle(e);
  //           handles =  tempObj
  //           console.log("handles = " + handles, executed++);
  //           if (handles.funcUno.length === 0 && handles.funcDos.length === 0) {
  //             base = handles;
  //           }
  //           else {
  //             let funcU = handles.funcUno;
  //             let funcD = handles.funcDos;
  //             base = createFunctionResult(funcU, funcD);
  //           }
  //           if (base && !base?.myVar || ((base && base[0]) && (!base[0]?.rndTitle || typeof base[0] !== "number")) || [base].length !== 0) {
  //             dataOR = globalHandleGetData(base);
  //             return dataOR
  //           }
  //           else {
  //             return {payload: base}
  //           }
  //         }
  //       }
  //     }
  //   }
  // }
  // let tempSc = new IsValidDoubleObject(eQueryObject);
  // let script = new IsValidDoubleObject(eQueryObject);
    // return script.objRes();
    // console.log(Object.getOwnPropertyNames(autoGlobe));
    // console.log(Object.getPrototypeOf(autoGlobe));
    // GameManager.setGameStart("Warrior");
    // let mmoRpgPlay = GameManager.setGameStart.instances[0];
    // let mmoRpgEnemy = GameManager.setGameStart.instances[1];
    // GameManager.setGameStart.instances.forEach((instance) => {
    //   console.log(`${JSON.stringify(instance)}`)
    // })
    // var numVarRnd = Math.floor(Math.random() * 25);
    // var functionObjectType = resolveParams(["isOmit",["e","b"],"isPick",["e","a"],"isExclude",["e","c"],"IsMapped.mapout",["e","f"],"isPropertyOf","e","isKeyOf","e","autoGlobe.trueVfalse","e",,"isTypeScript","e","isValidDoubleObject",{a:"e",b:"e"}]);
    // var functionObjectType = resolveParams(["dtlsPro","bounty","portBing","hunter"]);
    // let randomWord = rndWord();
    // let tyFile = wsSIPOC(randomWord);
    // console.log(tyFile.split(">")[1].split("<")[0]);
    // let arrDRnd = appSort(randNum(randomWord));
    // let searchResult = randomSubstance(0, 1, ["kVar", "kiloPoint"]).myNewArr;
    // let result = autoGlobe.functionRegistry.paramsList.find((rndS) => {
    //   return rndS.name === searchResult;
    // });
    // let fileIndex = handleRequest({parameter: {action:"getData"}});
    // let handles
    // if (e) {
    //   let tempObj = FunctionHandle.handleFunction(e);
    //   handles =  tempObj
    //   console.log("handles = " + handles, executed++);
    // }
    // else {
    //   let tempObj = FunctionHandle.handleFunction({parameter: {func:"vidPlylist",args:tyFile.split(">")[1].split("<")[0]}});
    //   handles = tempObj;
    //   console.log("handles = " + handles, executed++);
    // }
    // let base
    // if (handles.funcUno.length === 0 && handles.funcDos.length === 0) {
    //   base = handles;
    // }
    // else {
    //   let funcU = handles["exec"];
    //   let funcD = handles["args"];
    //   base = createFunctionResult(funcU, funcD);
    // }
    // if (base && !base?.myVar || ((base && base[0]) && (!base[0]?.rndTitle || typeof base[0] !== "number")) || [base].length !== 0) {
    //   dataOR = globalHandleGetData(base);
    //   return dataOR
    // }
    // else {
    //   return {payload: base}
    // }
    // autoGlobe.functionRegistry.domainTree();
    // let kilo = contentCDN(dataOR.message.content, {payL: dataOR})
    // let fileParams = autoGlobe.functionRegistry.paramsList[fileIndex];
    // exampleObjectType[randonWord] = [];
    // let bex = isOmit(exampleObjectType, "b");
    // bex = isOmit(bex, "c");
    // let scriptUrl = IsMapped.mapout(bex, [...fileParams?.parameters]);
    // let crfRes = createRandomFunction();
    // var functionObjectType = handleGetData();
    //misSt([Object.keys(crfRes),Object.values(crfRes)]);
    // var isExcludeValue = isOmit(functionObjectType["dtlsPro"], "c");
    // isExcludeValue = isOmit(isExcludeValue, "2");
    // isExcludeValue = isOmit(isExcludeValue, "3");
    // var teeValid1 = IsMapped.mapout({ 0: null }, [
    //   "isValidUrl",
    //   "http://www.google.com",
    // ])[0];
    // var forTruth = resolveParams(teeValid1);
    // var tee = isPropertyOf(teeValid1)
    // var kee = IsMapped.mapout(tee)
    // var noB = isValidKeys(forTruth);
    // console.log(typeof initForm);
    // if (e) {
    //   let tempObj = funcHandle(eQueryObject);
    //   handles =  tempObj.
    //   console.log("handles = " + handles, executed++);
    // }
    // else {
    //   handles = funcHandle();
    //   console.log("handles = " + handles, executed++);
    // }
    // let base
    // if (handles.funcUno.length === 0 && handles.funcDos.length === 0) {
    //   base = handles;
    // }
    // else {
    //   let funcU = handles.funcUno;
    //   let funcD = handles.funcDos;
    //   base = createFunctionResult(funcU, funcD);
    // }
    // if (base && !base?.myVar || ((base && base[0]) && (!base[0]?.rndTitle || typeof base[0] !== "number")) || [base].length !== 0) {
    //   dataOR = globalHandleGetData(base);
    //   return dataOR
    // }
    // else {
    //   return {payload: base}
    // }
  
  // try {
  //   let proScript = testPro.getOwnPropertyNames(script.prototype);
  // }
  // catch (proError) {}
};
