var iFC = function () {
  return iframeC();
};

function iframeC() {
  var content = HtmlService.createTemplate(
    `<!DOCTYPE html>
          <html>
            <head></head>
            <body>
              <div id="bodyHang">body hang</div>
            </body>
          </html>
  `,
  );
  content.alert = HtmlService.createHtmlOutput(
    `<script>
          alert("server side")
        </script>
  `,
  ).getContent();
  return content.evaluate().getContent();
  content.serverSide = HtmlService.createHtmlOutput(
    `<script>
          function serverSide(func, args) {
            return new Promise((resolve, reject) => {
              google.script.run
                .withSuccessHandler(result => {
                  const Route = {};

                  Route.path = function(route, callback) {
                    Route[route] = callback
                  };

                  Route.path("bHang", resolve);
                  return Route["bHang"](result)
                })
                .withFailureHandler(error => {
                  console.log(document.getElementById("test").innerHTML)
                  const Route = {};

                  Route.path = function(route, callback) {
                    Route[route] = callback
                  };

                  Route.path("bErr", reject);
                  return Route["bErr"](error)
                })
                .runBoilerplate([func],[args])
            });
          };

          serverSide("appSort")
            .then((hang) => {
              return hang
            })
        </script>
  `,
  ).getContent();
}

function classFiles(searchString) {
  class ClassifyFiles {
    constructor(searchString) {
      this.searchString = searchString;    
      const driveLink = filesGlobal(this.searchString,autoGlobe.functionRegistry.time);
      const arn = driveLink.arn;
      const iam = driveLink.iam;
      const file = driveLink.file;
      const files = driveLink.files;
      const strNw = driveLink.strNw;
      const fiTitle = driveLink.fiTitle;
      const fileUrl = driveLink.fileUrl;
      const mainStr = driveLink.mainStr;
      const searArn = driveLink.searArn;
      const dataTree = driveLink.dataTree;
      const filedMain = driveLink.filedMain;
      const manString = driveLink.manString;
      const testStrNw = driveLink.testStrNw;
      const targetFile = driveLink.targetFile;
      const searchQuery = driveLink.searchQuery;
      const rndFiledMain = driveLink.rndFiledMain;
      const crmCalcResult = driveLink.crmCalcResult;
      let dTreT = dataTree?.length > 0;
      if (dTreT) {
        let fileRes = [];
        this.fileRes = fileRes;
        dataTree?.forEach((url) => {
          this.urlTest = url;
          if (autoGlobe.vidData?.indexOf(url) !== -1) {
            fileRes.push(url);
          } 
          else {
            fileRes.push(url);
            updateQuote(
              JSON.stringify({
                name: "videoSheet",
                number: parseInt("001", 8),
                videoid: url,
                videodescription: searchString,
              }),
            );
          }
        })
      }
      else {
        if (!dTreT) {
          let matchLink = matchManager(null,searchString,autoGlobe.functionRegistry.time);
          const fderX = matchLink.fderX;
          this.fderX = fderX;
          // let mFd = dataTree?.length > 0;
          // if (mFd) {
          //   let fileRes = [];
          //   this.fileRes = fileRes;
          //   dataTree?.forEach((str) => {
          //     this.strTest = str;
          //     if (autoGlobe.vidData?.indexOf(str) !== -1) {
          //       fileRes.push(str);
          //     } 
          //     else {
          //       fileRes.push(str);
          //       updateQuote(
          //         JSON.stringify({
          //           name: "videoSheet",
          //           number: parseInt("001", 8),
          //           videoid: str,
          //           videodescription: searchString,
          //         }),
          //       );
          //     }
          //   })
          // }
          const apps = matchLink.apps;
          this.apps = apps;
          let mApp = apps?.length > 0;
          this.mApp = mApp;
          if (mApp) {
            let mAppRes = [];
            this.mAppRes = mAppRes;
            apps?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mAppRes.push(fbSearchR);
              } 
              else {
                fileRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const docs = matchLink.docs;
          this.docs = docs;
          let mDoc = docs?.length > 0;
          this.mDoc = mDoc;
          if (mDoc) {
            let mDocRes = [];
            this.mDocRes = mDocRes;
            docs?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mDocRes.push(fbSearchR);
              } 
              else {
                mDocRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const forms = matchLink.forms;
          this.forms = forms;
          let mFo = forms?.length > 0;
          this.mFo = mFo;
          if (mFo) {
            let mFoRes = [];
            this.mFoRes = mFoRes;
            forms?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mFoRes.push(fbSearchR);
              } 
              else {
                mFoRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const pdfs = matchLink.pdfs;
          this.pdfs = pdfs;
          let mPdf = pdfs?.length > 0;
          this.mPdf = mPdf;
          if (mPdf) {
            let mPdfRes = [];
            this.mPdfRes = mPdfRes;
            pdfs?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mPdfRes.push(fbSearchR);
              } 
              else {
                mPdfRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const midis = matchLink.midis;
          this.midis = midis;
          let mMidi = midis?.length > 0;
          this.mMidi = mMidi;
          if (mMidi) {
            let mMidiRes = [];
            this.mMidiRes = mMidiRes;
            midis?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mMidiRes.push(fbSearchR);
              } 
              else {
                mMidiRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const pngs = matchLink.pngs;
          this.pngs = pngs;
          let mPng = pngs?.length > 0;
          this.mPng = mPng;
          if (mPng) {
            let mPngRes = [];
            this.mPngRes = mPngRes;
            pngs?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mPngRes.push(fbSearchR);
              } 
              else {
                mPngRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const sheets = matchLink.sheets;
          this.sheets = sheets;
          let mSh = sheets?.length > 0;
          this.mSh = mSh;
          if (mSh) {
            let mShRes = [];
            this.mShRes = mShRes;
            sheets?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mShRes.push(fbSearchR);
              } 
              else {
                mShRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          const slides = matchLink.slides;
          this.slides = slides;
          let mSli = slides?.length > 0;
          this.mSli = mSli;
          if (mSli) {
            let mSliRes = [];
            this.mSliRes = mSliRes;
            slides?.forEach((str) => {
              this.strTest = str;
              let fbSearchR = fileBrowser(fderX,str).url;
              this.fbSearchR = fbSearchR;
              if (autoGlobe.vidData?.indexOf(fbSearchR) !== -1) {
                mSliRes.push(fbSearchR);
              } 
              else {
                mSliRes.push(fbSearchR);
                updateQuote(
                  JSON.stringify({
                    name: "videoSheet",
                    number: parseInt("001", 8),
                    videoid: fbSearchR,
                    videodescription: str,
                  }),
                );
              }
            })
          }
          // let tempFileArr = [];
          // this.tempFileArr = tempFileArr;
          // let tempFolderArr = [];
          // this.tempFolderArr = tempFolderArr;
          // for (let key in matchLink) {
          //   let i = 0;
          //   this.i = i;
          //   let l = Array.isArray(this.matchLink[key])? this.matchLink[key]?.length:[this.matchLink[key]]?.length;
          //   this.l = l;
          //   for (i,l;i<l;i++) {
          //     let matchType = typeof matchLink[key];
          //     this.matchType = matchType;
          //     if (matchType === "object") {
          //       tempFileArr.push(matchLink[key][i]);
          //     }
          //     else {
          //       if (matchType === "string") {
          //         if (tempFolderArr.indexOf(matchLink[key] === -1)) {
          //           tempFolderArr.push(matchLink[key]);
          //         }
          //       }
          //     }
          //   }
          // }
          // let fileArr = [];
          // this.fileArr = fileArr;
          // tempFolderArr.forEach((arrReslt) => {
          //   tempFileArr.forEach((strResult) => {
          //     fileObj = fileBrowser(arrReslt,strResult);
          //     fileArr.push(fileObj);
          //   })

          // })
          // let fileRes = [];
          // this.fileRes = fileRes;
          // fileArr?.forEach((obj) => {
          //   for (let key in obj) {
          //     // let i = 0;
          //     // let l = Array.isArray(obj[key])? obj[key]?.length:[obj[key]]?.length;
          //     // for (i,l;i<l;i++) {
          //     //   let objType = typeof obj[key];
          //     //   if (objType === "object") {

          //     //   }
          //     // }
          //     if (key === "url") {
          //       let objTest = obj[key];
          //       this.objTest = objTest;
          //       if (autoGlobe.vidData?.indexOf(objTest) !== -1) {
          //         fileRes.push(objTest);
          //       } 
          //       else {
          //         fileRes.push(objTest);
          //         updateQuote(
          //           JSON.stringify({
          //             name: "videoSheet",
          //             number: parseInt("001", 8),
          //             videoid: objTest,
          //             videodescription: searchString,
          //           }),
          //         );
          //       }
          //     }
          //   }
          // })
        }
      }
    }
  }
  let files = new ClassifyFiles(searchString);
  return files;
}

function resUrlData(searchString) {
  class DataApp {
    constructor(searchString) {
      let fndOrdObj = {};
      let noSearch = false;
      let uItems = false;
      let urlSearched = false;
      let vidsNo = false;
      let uItemsNo = false;
      if (typeof searchString === "undefined") {
        uItems = autoGlobe.uniqueItemArray()
        uItemsNo = uItems[Math.floor(Math.random() * Object.keys(uItems?.length)?.length)].Description;
        vidsNo = autoGlobe.vidSheetVals[Math.floor(Math.random() * Object.keys(autoGlobe.vidSheetVals)?.length)].Description;
        noSearch = [uItemsNo, vidsNo][Math.floor(Math.random(Math.floor(2)))];
        searchString = noSearch || strSearch.myNewArr;
      }
      else {
        urlSearched = vaURL(searchString).validatedResult.hostname
        if (urlSearched) {
          // Early return.
          return
        }
      }
      let splSearch = String(searchString).split("?");
      let uriSearchA = encodeURIComponent(String(splSearch[0]));
      let uriSearchB = "";
      if (splSearch?.length > 1) {
        uriSearchB = encodeURIComponent(String(splSearch[1]?.substring(1,splSearch[1].length)));
      }
      let vIDs = getVIVals(searchString)
      let searchArr = [];
      vIDs.forEach((term)  =>  {
        if (String(term).includes(searchString || ((uriSearchA && uriSearchB) || uriSearchA || uriSearchB))) {
          searchArr.push(term)
        }
      });
      let searchLink = false;
      if (searchArr.length > 0) {
        // let driveLink = new DriveFiles(String(searchString),autoGlobe.functionRegistry.time).dataTree;
        // let matchLink = matchManager(null,String(searchString),autoGlobe.functionRegistry.time);
        // let tempFileArr = [];
        // let tempFolderArr = [];
        // for (let key in matchLink) {
        //   let i = 0;
        //   let l = Array.isArray(matchLink[key])? matchLink[key]?.length:[matchLink[key]]?.length
        //   for (i,l;i<l;i++) {
        //     let matchType = typeof matchLink[key];
        //     if (matchType === "object") {
        //       tempFileArr.push(matchLink[key][i]);
        //     }
        //     else {
        //       if (matchType === "string") {
        //         if (tempFolderArr.indexOf(matchLink[key] === -1)) {
        //           tempFolderArr.push(matchLink[key]);
        //         }
        //       }
        //     }
        //   }
        // }
        // let fileArr = [];
        // tempFolderArr.forEach((arrReslt) => {
        //   tempFileArr.forEach((strResult) => {
        //     let fileObj = fileBrowser(arrReslt,strResult);
        //     fileArr.push(fileObj);
        //   })

        // })
        // let fileRes = [];
        // fileArr.forEach((obj) => {
        //   for (let key in obj) {
        //     // let i = 0;
        //     // let l = Array.isArray(obj[key])? obj[key]?.length:[obj[key]]?.length;
        //     // for (i,l;i<l;i++) {
        //     //   let objType = typeof obj[key];
        //     //   if (objType === "object") {

        //     //   }
        //     // }
        //     if (key === "url") {
        //       let objTest = obj[key];
        //       if (vidData.indexOf(objTest) !== -1) {
        //         fileRes.push(objTest);
        //         return;
        //       } else {
        //         fileRes.push(objTest);
        //         updateQuote(
        //           JSON.stringify({
        //             name: "videoSheet",
        //             number: 001,
        //             videoid: objTest,
        //             videodescription: String(searchString),
        //           }),
        //         );
        //       }
        //     }
        //   }
        // })
        fndOrdObj.playList = searchArr;
        fndOrdObj.hardUrl = searchArr[Math.floor(Math.random() * Math.floor(searchArr.length))];
        return fndOrdObj;
      }
      else {
        if (searchArr.length === 0) {
          searchLink = `http://www.bing.com/search?q=(${(uriSearchA)})%20intitle%3A%20-%20YouTube+AND+${(uriSearchB)}*&PC=U316&top=50&skip=0&FORM=CHROMN`;
          // fndOrdObj.hardUrl = searchLink;
          const options = { muteHTTPExceptions: true };
          let retries = 0;
          let maxRetries = 1;
          let delay = 1000;
          let data = null;
          try {
            data = getUrlResponse(searchLink, options);
            if (!data) {
              retries++;
              delay += 3002;
              Utilities.sleep(delay + Math.random() * 2000);
              Logger.log(`Rate limit hit, retrying in ${delay} ms`);
              while (retries < maxRetries) {
                try {
                  data = getUrlResponse(searchLink, options);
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
          }
          catch (error) {
            Logger.log("Error response received: " + l.stack);
            console.log("Error response received,", l.stack);
          }
          const videoSearch = data?.app;
          const vidsSearched = [];
          const vidValues = [];
          const sorFndOrd = [];
          [videoSearch].map((videoId) => {
            let idArray = videoId
              ?.slice(videoId.indexOf(`v=`))
              ?.toString()
              ?.split(`v=`);
            for (var i = 1; i < idArray?.length; i++) {
              let playId = idArray[i]?.toString()?.substring(0, 11);
              vidsSearched.push(playId);
              vidValues.push(playId.valueOf());
            }
            return vidsSearched.forEach(function (vid) {
              let vidObject = vid;
              if (
                vidObject[0].indexOf("=") === -1 &&
                vidObject[0].indexOf("query") === -1 &&
                vidObject[0].indexOf(";") === -1 &&
                vidObject[0].indexOf("ajax") === -1 &&
                vidObject[0].indexOf("whole") === -1 &&
                vidObject[0].indexOf("inner") === -1 &&
                vidObject[0].indexOf("strong") === -1 &&
                vidObject[0].indexOf("ing") === -1 &&
                vidObject[0].indexOf("brid") === -1 &&
                vidObject[0].indexOf("ctrl") === -1 &&
                vidObject[0].indexOf("location") === -1 &&
                vidObject[0].indexOf("wiki") === -1 &&
                vidObject[0].indexOf("//") === -1 &&
                vidObject[0].indexOf("Html") === -1 &&
                vidObject[0].indexOf("data") === -1 &&
                vidObject[0].indexOf("undefined") === -1 &&
                vidObject[0].indexOf("i?undefined") === -1 &&
                vidObject[0].indexOf("client") === -1 &&
                vidObject[0].indexOf("/") === -1 &&
                vidObject[0].indexOf("peri") === -1 &&
                vidObject[0].indexOf("ten") === -1 &&
                vidObject[0].indexOf("out") === -1 &&
                vidObject[0].indexOf("new") === -1 &&
                vidObject[0].indexOf("]") === -1 &&
                vidObject[0].indexOf("[") === -1 &&
                vidObject[0].indexOf("\\") === -1 &&
                vidObject[0].indexOf("get") === -1 &&
                vidObject[0].indexOf("&&") === -1 &&
                vidObject[0].indexOf("a.severity") === -1 &&
                vidObject[0].indexOf("b_cont") === -1 &&
                vidObject[0].indexOf(",") === -1 &&
                vidObject[0].indexOf("document.qu") === -1 &&
                vidObject[0].indexOf("1,typeof h!") === -1 &&
                vidObject[0].indexOf("EdgeWorksp") === -1 &&
                vidObject[0].indexOf("{") === -1 &&
                vidObject[0].indexOf("personaI") === -1
              ) {
                sorFndOrd.push(vid);
              }
            });
          });
          let i = 0;
          let l = sorFndOrd?.length;
          let fndOrd = [];
          for (i, l; i < l; i++) {
            sorFndOrd?.sort((a, b) => {
              if (a !== b && fndOrd?.indexOf(a) === -1) {
                if (fndOrd?.indexOf(a) > -1) {
                  return;
                }

                fndOrd?.push(a);
              } else if (a === b && fndOrd?.indexOf(a) === -1) {
                if (fndOrd?.indexOf(a) > -1) {
                  return;
                }

                fndOrd.push(a);
              } else if (b !== a && fndOrd.indexOf(b) === -1) {
                if (fndOrd.indexOf(b) > -1) {
                  return;
                }

                fndOrd?.push(b);
              }
            });
          }
          if (true) {
            this.hardUrl = searchLink;
            if (false) {
              this.options = options;
              this.retries = retries;
              this.maxRetries = maxRetries;
              this.delay = delay;
              this.i = i;
              this.l = l;
            }
            if (data) {
              this.data = data;
              this.videoSearch = videoSearch;
              this.vidsSearched = vidsSearched;
              this.vidValues = vidValues;
              this.sorFndOrd = sorFndOrd;
              this.fndOrd = fndOrd;
            }
          }
          updateQuote(
            JSON.stringify({
              name: "videoSheet",
              number: parseInt("001", 8),
              videoid: searchLink,
              videodescription: String(searchString),
            }),
          );
          // if (typeof fndOrd === "object") {
          //   break;
          // }
          // }
          // return fndOrdObj
        }
      }
      if (true) {
        if (true) {
          this.fndOrdObj = fndOrdObj;
          this.searchString = searchString;
          this.urlSearched = urlSearched;
          this.splSearch = splSearch;
          this.uriSearchA = uriSearchA;
          this.uriSearchB = uriSearchB;
          this.searchArr = searchArr;
          this.searchLink = searchLink;
        }
        if (noSearch) {
          this.uItemsNo = uItemsNo;
          this.vidsNo = vidsNo;
          this.noSearch = noSearch;
        }
        if (false) {
          this.uItems = uItems;
        }
      }


    }
  }
  let allData = new DataApp(searchString);
  return allData;
}

function needPastTime(searchString) {
  let fndOrdObj = resUrlData(searchString);
  // autoGlobe.functionRegistry.vidTree();
  // var vidSheetVals = autoGlobe.functionRegistry.getVideoList();
  // var vidData = [];
  // var vidVals = Object.values(vidSheetVals);
  // vidVals.forEach((val) => {
  //   var inValsKeys = Object.keys(val);
  //   var inVVals = Object.values(val);
  //   inVVals.forEach((inV) => {
  //     let truInv = autoGlobe.trueVfalse(inV);
  //     if (truInv) {
  //       vidData.push(inV);
  //     } else {
  //       return;
  //     }
  //   });
  // });
  // while (typeof fndOrd !== "object") {
    // if (typeof searchString === "undefined") {
    //   let uItems = autoGlobe.uniqueItemArray()
    //   var noSearch = uItems[Math.floor(Math.random() * Object.keys(uItems?.length)?.length)].Description;
    //   var searchString = noSearch || strSearch.myNewArr;
    // }
    // let searchLink = `http://www.bing.com/search?q=(${encodeURIComponent(String(searchString))})%20intitle%3A%20-%20YouTube+AND+${encodeURIComponent(String(searchString))}*&PC=U316&top=50&skip=0&FORM=CHROMN`;
    // if (vidData.indexOf(searchLink) !== -1) {
    //   // let driveLink = new DriveFiles(String(searchString),autoGlobe.functionRegistry.time).dataTree;
    //   let matchLink = matchManager(null,String(searchString),autoGlobe.functionRegistry.time);
    //   let tempFileArr = [];
    //   let tempFolderArr = [];
    //   for (let key in matchLink) {
    //     let i = 0;
    //     let l = Array.isArray(matchLink[key])? matchLink[key]?.length:[matchLink[key]]?.length
    //     for (i,l;i<l;i++) {
    //       let matchType = typeof matchLink[key];
    //       if (matchType === "object") {
    //         tempFileArr.push(matchLink[key][i]);
    //       }
    //       else {
    //         if (matchType === "string") {
    //           if (tempFolderArr.indexOf(matchLink[key] === -1)) {
    //             tempFolderArr.push(matchLink[key]);
    //           }
    //         }
    //       }
    //     }
    //   }
    //   let fileArr = [];
    //   tempFolderArr.forEach((arrReslt) => {
    //     tempFileArr.forEach((strResult) => {
    //       let fileObj = fileBrowser(arrReslt,strResult);
    //       fileArr.push(fileObj);
    //     })

    //   })
    //   let fileRes = [];
    //   fileArr.forEach((obj) => {
    //     for (let key in obj) {
    //       // let i = 0;
    //       // let l = Array.isArray(obj[key])? obj[key]?.length:[obj[key]]?.length;
    //       // for (i,l;i<l;i++) {
    //       //   let objType = typeof obj[key];
    //       //   if (objType === "object") {

    //       //   }
    //       // }
    //       if (key === "url") {
    //         let objTest = obj[key];
    //         if (vidData.indexOf(objTest) !== -1) {
    //           fileRes.push(objTest);
    //           return;
    //         } else {
    //           fileRes.push(objTest);
    //           updateQuote(
    //             JSON.stringify({
    //               name: "videoSheet",
    //               number: 001,
    //               videoid: objTest,
    //               videodescription: String(searchString),
    //             }),
    //           );
    //         }
    //       }
    //     }
    //   })
    //   fndOrdObj.playList = fileRes;
    //   fndOrdObj.hardUrl = searchLink;
    //   return fndOrdObj;
    // } 
    // else {
    //   updateQuote(
    //     JSON.stringify({
    //       name: "videoSheet",
    //       number: 001,
    //       videoid: searchLink,
    //       videodescription: String(searchString),
    //     }),
    //   );
    // }
    // const options = { muteHTTPExceptions: true };
    // let retries = 0;
    // let maxRetries = 1;
    // let delay = 1000;
    // let data = null;
    // try {
    //   data = getUrlResponse(searchLink, options);
    //   if (!data) {
    //     retries++;
    //     delay += 3002;
    //     Utilities.sleep(delay + Math.random() * 2000);
    //     Logger.log(`Rate limit hit, retrying in ${delay} ms`);
    //     while (retries < maxRetries) {
    //       try {
    //         data = getUrlResponse(searchLink, options);
    //       }
    //       catch (error) {
    //         Logger.log("Error fetching data: " + error);
    //         retries++;
    //         delay += 2;
    //         Utilities.sleep(delay);
    //       }
    //     }
    //     Logger.log("Max retries reached, failed to fetch data.");
    //   }
    // }
    // catch (error) {
    //   Logger.log("Error response received: " + l.stack);
    //   console.log("Error response received,", l.stack);
    // }
    // const videoSearch = data?.app;
    // const vidsSearched = [];
    // const vidValues = [];
    // const sorFndOrd = [];
    // [videoSearch].map((videoId) => {
    //   const idArray = videoId
    //     ?.slice(videoId.indexOf(`v=`))
    //     ?.toString()
    //     ?.split(`v=`);
    //   for (var i = 1; i < idArray?.length; i++) {
    //     const playId = idArray[i]?.toString()?.substring(0, 11);
    //     vidsSearched.push(playId);
    //     vidValues.push(playId.valueOf());
    //   }
    //   return vidsSearched.forEach(function (vid) {
    //     const vidObject = vid;
    //     if (
    //       vidObject[0].indexOf("=") === -1 &&
    //       vidObject[0].indexOf("query") === -1 &&
    //       vidObject[0].indexOf(";") === -1 &&
    //       vidObject[0].indexOf("ajax") === -1 &&
    //       vidObject[0].indexOf("whole") === -1 &&
    //       vidObject[0].indexOf("inner") === -1 &&
    //       vidObject[0].indexOf("strong") === -1 &&
    //       vidObject[0].indexOf("ing") === -1 &&
    //       vidObject[0].indexOf("brid") === -1 &&
    //       vidObject[0].indexOf("ctrl") === -1 &&
    //       vidObject[0].indexOf("location") === -1 &&
    //       vidObject[0].indexOf("wiki") === -1 &&
    //       vidObject[0].indexOf("//") === -1 &&
    //       vidObject[0].indexOf("Html") === -1 &&
    //       vidObject[0].indexOf("data") === -1 &&
    //       vidObject[0].indexOf("undefined") === -1 &&
    //       vidObject[0].indexOf("client") === -1 &&
    //       vidObject[0].indexOf("/") === -1 &&
    //       vidObject[0].indexOf("peri") === -1 &&
    //       vidObject[0].indexOf("ten") === -1 &&
    //       vidObject[0].indexOf("out") === -1 &&
    //       vidObject[0].indexOf("new") === -1 &&
    //       vidObject[0].indexOf("]") === -1 &&
    //       vidObject[0].indexOf("[") === -1 &&
    //       vidObject[0].indexOf("\\") === -1 &&
    //       vidObject[0].indexOf("get") === -1 &&
    //       vidObject[0].indexOf("&&") === -1 &&
    //       vidObject[0].indexOf("a.severity") === -1 &&
    //       vidObject[0].indexOf("b_cont") === -1 &&
    //       vidObject[0].indexOf(",") === -1 &&
    //       vidObject[0].indexOf("document.qu") === -1 &&
    //       vidObject[0].indexOf("1,typeof h!") === -1 &&
    //       vidObject[0].indexOf("EdgeWorksp") === -1 &&
    //       vidObject[0].indexOf("{") === -1 &&
    //       vidObject[0].indexOf("personaI") === -1
    //     ) {
    //       sorFndOrd.push(vid);
    //     }
    //   });
    // });
    // let i = 0;
    // let l = sorFndOrd?.length;
    // let fndOrd = [];
    // for (i, l; i < l; i++) {
    //   sorFndOrd?.sort((a, b) => {
    //     if (a !== b && fndOrd?.indexOf(a) === -1) {
    //       if (fndOrd?.indexOf(a) > -1) {
    //         return;
    //       }

    //       fndOrd?.push(a);
    //     } else if (a === b && fndOrd?.indexOf(a) === -1) {
    //       if (fndOrd?.indexOf(a) > -1) {
    //         return;
    //       }

    //       fndOrd.push(a);
    //     } else if (b !== a && fndOrd.indexOf(b) === -1) {
    //       if (fndOrd.indexOf(b) > -1) {
    //         return;
    //       }

    //       fndOrd?.push(b);
    //     }
    //   });
    // }
    // if (typeof fndOrd === "object") {
    //   break;
    // }
  // }

  let fndOrd = false;
  if (fndOrdObj?.fndOrd) {
    fndOrd = fndOrdObj?.fndOrd;
  } 

  if (fndOrd) {
    if (Array.isArray(fndOrd) && fndOrd?.length > 0) {
      // let randomKey = 0;
      let rndRes = [];
      let randomKey = Math.floor(Math.random() * Math.floor(fndOrd?.length)); // Math.floor(Math.random());
      let rndSort = false;
      let sorKind = false;
      let revKind = false;
      let popKind = false;
      let rndKind = false;
      fndOrd.forEach((test) => {
        let elaspeTime = autoGlobe.functionRegistry.time;
        let timeToExecute = autoGlobe.functionRegistry.timeLeftToExecute;
        for (let i = 0, l = randomKey; i < l; i++) {
          if (
            test.indexOf("false") === -1 &&
            test.indexOf("var") === -1 &&
            test.indexOf("=") === -1 &&
            test.indexOf(".") === -1 &&
            test.indexOf("(") === -1 &&
            test.indexOf(")") === -1 &&
            test.indexOf("_") === -1 &&
            test.indexOf(";") === -1 &&
            test.indexOf('"') === -1 &&
            test.indexOf("Error") === -1 &&
            test.indexOf("error") === -1 &&
            test.indexOf("Codes") === -1 &&
            test.indexOf("siz23") === -1 &&
            test.indexOf(":") === -1 &&
            test.indexOf("{}") === -1 &&
            test.indexOf("}") === -1 &&
            test.indexOf("<") === -1 &&
            test.indexOf(">") === -1 &&
            test.indexOf("r[1]+r[3],a") === -1 &&
            test.indexOf("EdgeWorksp") === -1 &&
            test.indexOf("new XMLHttp") === -1
            ) {
            if (test && rndRes.indexOf(test) === -1) {
              if (autoGlobe.vidData.indexOf(test) !== -1) {
                rndRes.push(test);
                return;
              } 
              else {
                if (String(test)?.length > 0) {
                  rndRes.push(test);
                  updateQuote(
                    JSON.stringify({
                      name: "videoSheet",
                      number: 001,
                      videoid: test,
                      videodescription: String(searchString),
                    }),
                  );
                }
              }
            }
          }
        }
      });
      // if (rndRes && rndRes?.length === 0) {
      //   return fndOrdObj
      //   let isItValid = isValidUrl(String(searchString));
      //   if (isItValid && isItValid.url) {
      //     rndRes =  isItValid.url;
      //   }
      // }
      
      if (rndRes && rndRes?.length > 0) {
        rndSort = [];
        for (let i = 0, l = rndRes?.length; i < l; i++) {
          let sorRes = rndRes.filter((o) => {
            return o != rndRes[i];
          });
          rndSort.push(sorRes);
        }
        sorKind = rndSort.toString().split(" ");
        revKind = sorKind.reverse();
        popKind = revKind.pop();
        rndKind = popKind.split(",");
        fndOrdObj.playList = rndKind;
      }
      else {
        if (rndRes && rndRes?.length === 0) {
          // autoGlobe.functionRegistry.vidTree();
          // vidSheetVals = autoGlobe.functionRegistry.getVideoList();
          // vidData = [];
          // vidVals = Object.values(autoGlobe.vid);
          // autoGlobe.vidVals.forEach((val) => {
          //   let inValsKeys = Object.keys(val);
          //   let inVVals = Object.values(val);
          //   inVVals.forEach((inV) => {
          //     let truInv = autoGlobe.trueVfalse(inV);
          //     if (truInv) {
          //       vidData.push(inV);
          //     } else {
          //       return;
          //     }
          //   });
          // });

          let playVid = [];
          let vidKeys = Object.keys(autoGlobe.vidSheetVals);
          vidKeys.forEach((key) => {
            let vidObj = autoGlobe.vidSheetVals[key];
            let goodDescA = String(vidObj["Description"]).indexOf("[") === -1;
            let goodDescB = String(vidObj["Description"]).indexOf("/") === -1;
            if (vidObj && String(vidObj["Description"]) && (goodDescA && goodDescB)) {
              let videoId = vidObj["Video"];
              let matchKeys = Object.keys(vidObj);
              matchKeys.forEach((match) => {
                if (match === "Description") {
                  let vidMatch = vidObj[match];
                  let goodDescC = String(vidMatch).indexOf("oop benefit inheritance javascript deep div") === -1;
                  let goodDescD = String(vidMatch).indexOf("(") === -1;
                  let goodDescE = String(vidMatch).indexOf("[") === -1;
                  let truMatch = autoGlobe.trueVfalse(vidMatch);
                  if (truMatch && typeof vidMatch !== "number" && goodDescC && goodDescD && goodDescE) {
                    let searchMatch = String(vidMatch)?.search(String(searchString)) > -1;
                    let matchSearch = String(searchString)?.search(String(vidMatch)) > -1;
                    if (searchMatch || matchSearch) {
                      playVid.push(videoId);
                    }
                  }
                  else {
                    if (truMatch && typeof vidMatch === "number") {
                      let matchSearch = String(searchString)?.search(vidMatch) > -1;
                      if (matchSearch) {
                        playVid.push(videoId);
                      }

                    }
                  }
                }
              });
            }
          });
          fndOrdObj.playList = playVid;
        }
      }
      return fndOrdObj;
    }
  }
  else {
    if (!fndOrd) {
      return fndOrdObj;
    }
  }
}

function pastTime(url) {
  const uniqueVid = needPastTime(
    `https://www.bing.com/search?q=%20site%3Ayoutube.com&PC=U316$top=50&$skip=0&FORM=PORE`,
    `v=`,
    0,
    10,
  );
  const randomKey = Math.floor(Math.random() * Math.floor(uniqueVid?.playList?.length)); // Math.floor(Math.random());
  const videoPlaylist = covObjects(uniqueVid?.playList, ["youtubeID"]);
  // const randomKey = Math.floor(Math.random() * (Math.floor(10000)))// Math.floor(Math.random());
  const uniqueKey = [videoPlaylist].entries().next().value;
  console.log(uniqueKey[1][randomKey]);
  // const randomCo = uniqueKey[1][randomKey];
  // const randomTitle = randomCo["youtubeID"];
  // const randomTicker = randomCo["ticker"];
  // const randomCIK = randomCo["cik_str"];
}

var seoKeyword = function () {
  needPastTime(`lawyer mugs`);
};

function videoPage(search) {
  // var search = "NEWMONT Corp. DE"
  var res = seoSheet(search).keyWords;
  var resRnd = Math.floor(Math.random() * Math.floor(res?.length));
  var content = res[resRnd];
  var youPlayer = videoPlayer(content);
  var content = HtmlService.createTemplate(`
  ${
    contentApp(
      `
    <?!= playerPlayer ?><?!= y_t_player.getContent() ?>`,
      { playerPlayer: youPlayer },
    )
    //:contentFile('uiAccess')
  }`); //("\n <? var yourVideos = videoPlayer(\"playlist\", \"UU6DOFpA9UCTgNwJiVX1IOpQ\"); ?><?!= yourVideos ?>");
  return content.getRawContent();
}

function videoPlayer(searchString) {
  //var url = seoSheet(encodeURIComponent(searchString)).url;
  //Youtube Widget
  var uti = sheetSeo(pastSeo(skyNeed(`searchString`)));
  const idArray = uti.map((piece) => {
    console.log(typeof piece);
    if (typeof piece === "undefined") {
      console.log("it's typeof piece  === " + typeof piece);
      return;
    } else {
      return piece;
    }
  });
  const randomPlaylist = [];
  for (var i = 0, l = idArray?.length; i < l; i++) {
    const randomVidKey = Math.floor(Math.random() * Math.floor(idArray?.length)); // Math.floor(Math.random());
    randomPlaylist.push(idArray[randomVidKey]);
  }
  if (randomPlaylist?.length === 0) {
    return;
  }
  let vidPlaylist = function () {
    const randomVidKey = Math.floor(
      Math.random() * Math.floor(randomPlaylist?.length),
    ); // Math.floor(Math.random());
    const videoObject = covObjects(randomPlaylist, ["youtubeID"]);
    const uniqueVidKey = [videoObject].entries().next().value;
    const randomVid = uniqueVidKey[1][randomVidKey];
    if (typeof randomVid === "undefined") {
      return;
    }
    const rVideo = randomVid["youtubeID"];
    return rVideo;
  };
  const randomVideo = vidPlaylist();
  const titleVar = JSON.stringify(searchString);
  const playListVar = JSON.stringify(randomPlaylist);
  const videoTable = [randomPlaylist]
    .map((v) => {
      return `<tr><td>${geneFrame("https://www.youtube.com/watch?v=" + v[0])}<br /><a class="waves-effect waves-light btn" href="https://www.youtube.com/watch?v=${v[0]}" target="_blank">${v[0]}</a></td></tr>`;
    })
    .toString()
    .replace(/,/g, "");
  const result = JSON.stringify(videoTable);
  const html = HtmlService.createTemplate(
    `<!DOCTYPE html>
            <html id="test">
              <head>
                <base target="_parent">
              </head>
              <body  id="template">
                <div class="row">
                  <nav class="col s10 push-s1 push-m1 push-l1 menu z-depth-5 card-panel amber scale-out scale-in" style="font-size: 30px">
                    <div class="container">
                      <a href="${url}" target="_top">
                        <h1 class="col s12 receipt nav-wrapper deep-purple darken-1 z-depth-5 toolbar_icon toolbar_iconHover scale-transition scale-out scale-in btn-large"  style="font-size: 30px" id="reload01">
                          <?= searchTtile ?>
                        </h1>
                      </a>
                    </div>
                  </nav>
                </div>
                <div class="row">
                <div class="col s10 card-panel amber push-s1 push-m1 push-l1">
                <div class="container">
                <div class="col s12 receipt red">
                <label id="spLab">
                  <strong>Research</strong>
                </label>
                <table class="striped centered highlight responsive-table grey z-depth-5" style="width:100%">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Videos</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style="vertical-align: top;text-align: left">
                        <table class="striped centered highlight responsive-table grey z-depth-5" style="width:100%">
                          <tbody>
                            <td>
                              <div id="player1"></div>
                            </td>
                          </tbody>
                        </table>
                      </td>
                      <td style="text-align: right">
                        <table class="striped centered highlight responsive-table grey z-depth-5" style="width:100%">
                          <tbody id="reload02">
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="row">
                  <div class="col s12 card-panel l12 m12 receipt red">
                    <div class="z-depth-5 grey toolbar_icon toolbar_iconHover container col s12 receipt">
                      <div class="col s12 l12 m12 receipt red">
                        <input style="font-size:18pt;color:green" placeholder="research" class="timepicker flow-text menu-img z-depth-5 card-panel black scale-transition scale-out scale-in receipt btn-large" id="spSearch"  type="search" />
                      </div>
                    </div>
                  </div>
                </div>
                </div></div></div></div>
                <script>
                  // 2. This code loads the IFrame Player API code asynchronously.
                  var tag = document.createElement('script');
                  tag.src = "https://www.youtube.com/iframe_api";
                  var firstScriptTag = document.getElementsByTagName('script')[0];
                  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

                  // 3. This function creates an <iframe> (and YouTube player)
                  //    after the API code downloads.
                  var player1;
                  var ctr = 0;

                  function onYouTubeIframeAPIReady() {
                    console.log("youtube API ready");
                    player1 = 
                      new YT
                        .Player('player1', 
                          {
                            height: '505',
                            width: '585',
                            playerVars: 
                              {
                                'autoGlobelay': 1,
                                'loop': 1,
                                'controls': 0,
                                'rel': 0,
                                'autohide': 1,
                                'playsinline': 0,
                                'mute': 0,
                                'modestbranding': 1,
                                'vq': 'hd1080',
                                'rel': 0,
                                'iv_load_policy': 3,
                                'cc_load_policy': 1
                              },
                            events: 
                              {
                                'onReady': onPlayerReady,
                                'onStateChange': onPlayerStateChange,
                                'onError': onPlayerError
                              }
                          });
                  };

                  var playlistIndex = 0

                  // 4. The API will call this function when the video player is ready.
                  function onPlayerReady(event) {
                    event.target.loadPlaylist(<?!= myPlayList ?>, ctr);
                    ctr++;
                    //event.target.loadVideoById({videoId: <?!= vidTubeId ?>});
                    // console.log("videoId: " + ${randomVideo});
                    event.target.setShuffle()
                    event.target.setLoop()
                    event.target.playVideo()
                  };

                  // 5. The API calls this function when the player's state changes.
                  //    The function indicates that when playing a video (state=1),
                  //    the player should play for six seconds and then stop.
                  var done = false;

                  function onPlayerStateChange(event) {
                    if (event.data == YT.PlayerState.UNSTARTED && !done) {
                      var youtubeID = event.target.getVideoUrl()
                      changeBorderColor(event.data);
                      setTimeout(playVideo)
                    }
                    else if (event.data == YT.PlayerState.ENDED && !done) {
                      //console.log("load another video");
                      player1.loadPlaylist(<?!= myPlayList ?>, ctr);
                      ctr++;          
                      // setTimeout(player1.loadVideoById(${vidPlaylist()}));
                      //setTimeout(nextVideo);
                      changeBorderColor(event.data);
                    }
                    else if (event.data == YT.PlayerState.PAUSED && !done) {
                      setTimeout(pauseVideo);
                      changeBorderColor(event.data);
                    }
                    else if (event.data == YT.PlayerState.BUFFERING && !done) {
                      setTimeout(playVideo);
                      changeBorderColor(event.data);
                    }
                    else if (event.data == YT.PlayerState.VIDEO_CUED && !done) {
                      setTimeout(playVideo);
                      changeBorderColor(event.data);
                    }

                    // done = true;
                  }

                  function changeBorderColor(playerStatus) {
                    var color;

                    if (playerStatus == -1) {
                      color = "#37474F"
                    } // unstarted = gray
                    else if (playerStatus == 0) {
                      color = "#FFFF00"
                    } // ended = yellow
                    else if (playerStatus == 1) {
                      color = "#33691E"
                    } // playing = green
                    else if (playerStatus == 2) {
                      color = "#DD2C00"
                    } // paused = red
                    else if (playerStatus == 3) {
                      color = "#AA00FF"
                    } // buffering = purple
                    else if (playerStatus == 5) {
                      color = "#FF6DOO"
                    }; // video cued = orange

                    if (color) {
                      document.getElementById('player1').style.borderColor = color;
                    }
                  }

                  function stopVideo() {
                    player1.stopVideo();
                  };

                  function getVideoUrl() {
                    player1.getVideoUrl();
                  };

                  function setLoop() {
                    player1.setLoop(true);
                  };

                  function setShuffle() {
                    player1.setShuffle(true);
                  };

                  function playVideo() {
                    player1.playVideo();
                  };

                  function nextVideo() {
                    player1.nextVideo();
                  };

                  function pauseVideo() {
                    player1.pauseVideo();
                  };

                  function onPlayerError() {
                    player1.destroy;
                    onYouTubeIframeAPIReady();
                  };

                </script>
                <script>
                  document.addEventListener("DOMContentLoaded", function() {
                    function serverside(func, args) {
                      return new Promise((resolve, reject) => {
                        google.script.run
                          .withSuccessHandler((result) => {
                              resolve(result)
                            })
                          .withFailureHandler((error) => {
                              reject(error)
                            })
                          .runBoilerplate(func, args)
                      })
                    };
                    
                    var surveyTube = document.getElementById("spSearch")

                    surveyTube.addEventListener('keypress', function(event) {
                      // If the user preses the "Enter" key on the keyboard. 
                      if (event.key === "Enter")  {
                        const results = document.getElementById("spSearch")
                        const strValue = results.value

                        if (!strValue) {
                          document.getElementById("spLab").innerText = "... Loading"

                          serverside("surveyPlayer")
                            .then((stream) => {
                              if (stream) {
                                document.getElementById("spLab").innerText = ""
                              }
                              else {
                                document.getElementById("spLab").innerText =  JSON.stringify(e)
                              }
                            })
                            .catch((er) => {
                              console.log(er)
                              document.getElementById("spLab").innerText =  JSON.stringify(er)
                            })
                        }

                        results.addEventListener("change",(e) => {
                          var cap = e.target.value
                          document.getElementById("spSearch").value = ""
                          document.getElementById("spLab").innerText = "... waiting for " + strValue

                          serverside("surveyPlayer", [cap])
                            .then((html) => {
                              if (html) {
                                // User clicked "No" or X in the title bar.
                                document.getElementById("spLab").innerText = ""
                              }
                            })
                            .catch((er) => {
                              console.log(er)
                              document.getElementById("spLab").innerText =  JSON.stringify(er)
                            })
                        })
                      }
                    })

                    document.getElementById("reload02").innerHTML = ${result};
                  })
                </script>
              </body>
            </html>`,
  );
  html.vidTubeId = JSON.stringify(randomVideo);
  html.researchId = randomVideo;
  html.searchTtile = searchString;
  html.myPlayList = [playListVar].sort((a, b) => a - b);
  return html.evaluate().getContent();
}

// console.log(JSON.stringify(randomPlaylist[0][randomVidKey]))
// const rdmIdArray = Utilities.jsonStringify([randomPlaylist])
// const plVidKey = Math.floor(Math.random() * (Math.floor(randomPlaylist?.length)))// Math.floor(Math.random());
// const playVid = Utilities.jsonStringify(randomPlaylist[0][plVidKey])}

// serverSide('youTube', [])
// .then((content) => {document.getElementById('template').innerHTML = content})
// .catch((error) => {console.log(error)});
// serverSide('checkOnDay', [])
// .then((content) =>
// {document.getElementById('checkOnDay').addEventListener('click', userClicked);
//   function userClicked()
//         {document.getElementById('template').innerHTML = content}})
// .catch((error) => {console.log(error)});

// serverSide('onYouTubeIframeAPIReady', ['', ''])
// .then((content) =>
// {document.getElementById('mainIndex').addEventListener('click', userClicked);
//   function userClicked()
//         {document.getElementById('template').innerHTML = content}})
// .catch(
//     (error) => {console.log(error)});

// function iframeC() {
//   return JSON.stringify({
//     appJs:
//       function create() {
//       function serverSide(func, args) {
//         return new Promise((resolve, reject) => {
//             HtmlService.createTemplate(`
//             <script>
//               google.script.run
//               .withSuccessHandler(result => {
//                 const Route = {};
//                 Route.path = function(route, callback) {
//                     Route[route] = callback
//                   }
//                 Route.path("bHang", ${resolve});
//                 return Route["bHang"](result)
//                 })
//               .withFailureHandler(error => {
//                   console.log(document.getElementById("test").innerHTML)
//                   const Route = {};
//                   Route.path = function(route, callback) {
//                       Route[route] = callback
//                     }
//                   Route.path("bErr", ${reject});
//                   return Route["bErr"](error)
//                 })
//               .runBoilerplate(${[func]},${[args]})
//             </script>`).evaluate().asTemplate()
//           }
//         )
//       };
//       JSON.stringify(serverSide("appSort")
//       .then((hang) => {
//           return hang
//         }))
//       }
//     ,
//   })
// }
