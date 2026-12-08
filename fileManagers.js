function driveManagerFilter(filterFiles) {
  console.log(
    "DEBUG: line 2\ndriveManagerFilter(filterFiles: " +
      filterFiles +
      ")",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveManagerFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  // var rndFolder = Math.floor(Math.random() * Math.floor(folderMain.length));
  // folder = folderMain[rndFolder];
  var folderMain = folderManager();
  var fileHelperFunction = function () {
    var rndFolder =
      folderMain[Math.floor(Math.random() * Math.floor(folderMain.length))];
    return matchManager(rndFolder).forms;
  };
  fileList = fileHelperFunction();
  var rndFile =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndFile,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [filterFiles && filterFiles !== "filterFiles" ? filterFiles : rndFile]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName(folder).next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var currentFileUrl = myFile.getUrl();
    // var currentFileUrl =  FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveForms() {
  console.log(
    "boilerplate fileManagers: line 63\ndriveForms()\n ",
  );
  console.log(autoGlobe.functionRegistry.time + "\n" + arguments.callee.name);
  var fileList = [];
  while (fileList.length === 0) {
    fileList = matchManager("Forms").forms;
  }
  var eFolder = DriveApp.getFoldersByName("Forms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(fileList.length));
  var file = fileList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    console.log(myFile.getName());
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  console.log(dataTree);
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  console.log(dataTree.length);
  console.log(rndFiledMain);
  var filedMain = dataTree[rndFiledMain];
  console.log(filedMain);
  return filedMain;
}

function driveFormsFilter(filterFiles) {
  console.log(
    "boilerplate fileManagers: line 93\ndriveFormsFilter(filterFiles: " +
      filterFiles +
      ")"
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveFormsFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("Forms").forms;
  var rndForm =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndForm,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [filterFiles && filterFiles !== "filterFiles" ? filterFiles : rndForm]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("Forms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveSheets() {
  console.log(
    "boilerplate fileManagers: line 146\ndriveSheets()",
  );
  console.log(formatTime(autoGlobe.functionRegistry.time) + "\ndriveSheets()");
  var fileList = [];
  while (fileList.length === 0) {
    fileList = matchManager("Sheets").sheets;
  }
  var eFolder = DriveApp.getFoldersByName("Sheets").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(fileList.length));
  var file = fileList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    console.log(myFile.getName());
    var myFileUrl = myFile.getUrl();
    // var currentFileUrl =  FormApp.openByUrl(myFileUrl).getPublishedUrl();
    // dataTree.push(currentFileUrl);
    dataTree.push(myFileUrl);
  }
  console.log(dataTree);
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  console.log(dataTree.length);
  console.log(rndFiledMain);
  // var filedMain = dataTree[rndFiledMain]
  var filedMain = FormApp.openByUrl(dataTree[rndFiledMain]).getPublishedUrl();
  console.log(filedMain);
  return filedMain;
}

function driveSheetsFilter(filterFiles) {
  console.log(
    "boilerplate fileManagers: line 178\ndriveSheetsFilter(filterFiles: " +
      filterFiles +
      ") "
  );
  // console.log(
  //   autoGlobe.functionRegistry.time +
  //     "\ndriveSheetsFilter(filterFiles)" +
  //     arguments.callee.name +
  //     "\n!" +
  //     filterFiles +
  //     ", = " +
  //     !filterFiles,
  // );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("Sheets").sheets;
  var rndSheet =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndSheet,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [
            filterFiles && filterFiles !== "filterFiles"
              ? filterFiles
              : rndSheet,
          ]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("Sheets").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    // var currentFileUrl =  FormApp.openByUrl(myFileUrl).getPublishedUrl();
    // dataTree.push(currentFileUrl)
    dataTree.push(myFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  // var filedMain = dataTree[rndFiledMain]
  try {
    var filedMain = SpreadsheetApp.openByUrl(dataTree[rndFiledMain]).getUrl();
    return filedMain;
  } catch (err) {
    Logger.log("Error trying to return a form: " + err.stack);
  }
}

function driveWebForms() {
  console.log(
    "boilerplate fileManagers: line 233\n() ",
  );
  console.log(autoGlobe.functionRegistry.time + "\n" + arguments.callee.name);
  var fileList = matchManager("webForms").forms;
  // while (fileList.length === 0) {
  //   fileList = matchManager("webForms").forms;
  // }
  // return console.log(fileList)
  var eFolder = DriveApp.getFoldersByName("webForms").next();
  var dataTree = [];
  var file;
  var folderFile;
  while (dataTree.length < Math.floor(Math.random() * 26)) {
    file = fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
    folderFile = eFolder.getFilesByName(file);
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  // return console.log(dataTree)
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveWebFormsFilter(filterFiles) {
  console.log(
    "DEBUG: line 316\ndriveWebFormsFilter(filterFiles: " +
      filterFiles +
      ") ",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveWebFormsFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("webForms").forms;
  var rndWebForm =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndWebForm,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [
            filterFiles && filterFiles !== "filterFiles"
              ? filterFiles
              : rndWebForm,
          ]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("webForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveVideoForms() {
  console.log(
    "boilerplate fileManagers: line 314\ndriveVideoForms() ",
  );
  console.log(autoGlobe.functionRegistry.time + "\ndriveVideoForms()");
  var  fileList = matchManager("videoForms").forms;
  // while (fileList.length === 0) {
  // }
  // return console.log(fileList)
  var eFolder = DriveApp.getFoldersByName("videoForms").next();
  var dataTree = [];
  while (dataTree.length < Math.floor(Math.random() * 26)) {
  var file = fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  var folderFile = eFolder.getFilesByName(file);
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  // return console.log(dataTree)
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveVideoFormsFilter(filterFiles) {
  console.log(
    "DEBUG : line 426 \ndriveVideoFormsFilter(filterFiles: " + filterFiles +")"
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveVideoFormsFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("videoForms").forms;
  var rndVideoForm =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndVideoForm,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [
            filterFiles && filterFiles !== "filterFiles"
              ? filterFiles
              : rndVideoForm,
          ]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("videoForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveDocBrowser() {
  console.log(
    "DEBUG : line 483\ndriveDocBrowser() ",
  );
  var files = DriveApp.searchFiles(
    'mimeType = "application/vnd.google-apps.document"',
  );
  var docsList = [];
  while (files.hasNext()) {
    var file = files.next();
    docsList.push(file.getUrl());
  }
  return docsList;
}

function driveDocForms() {
  console.log(
    "DEBUG : line 499\ndriveDocForms() ",
  );
  console.log(autoGlobe.functionRegistry.time + "\ndriveDocForms()");
  var fileList = [];
  while (fileList.length === 0) {
    fileList = matchManager("docForms").forms;
  }
  // return console.log(fileList)
  var eFolder = DriveApp.getFoldersByName("docForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(fileList.length));
  var file = fileList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  // return console.log(dataTree)
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function driveDocFormsFilter(filterFiles) {
  console.log(
    "DEBUG : line 526\ndriveDocFormsFilter(filterFiles: " +
      filterFiles +
      ") ",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveDocFormsFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("docForms").forms;
  var rndDoc =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndDoc,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [filterFiles && filterFiles !== "filterFiles" ? filterFiles : rndDoc]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("docForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function drivePictForms() {
  console.log(
    "DEBUG : line \n(: " + +")\n ",
  );
  console.log(autoGlobe.functionRegistry.time + "\ndrivePictForms()");
  var fileList = [];
  while (fileList.length === 0) {
    fileList = matchManager("pictForms").forms;
  }
  // return console.log(fileList)
  var eFolder = DriveApp.getFoldersByName("pictForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(fileList.length));
  var file = fileList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  // return console.log(dataTree)
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function drivePictFormsFilter(filterFiles) {
  console.log(
    "DEBUG : line \n(: " + +") ",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndrivePictFormsFilter(filterFiles)\n!" +
      filterFiles +
      ", = " +
      !filterFiles,
  );
  var fileList = [];
  var lowList = [];
  fileList = matchManager("pictForms").forms;
  var rndPictForm =
    fileList[Math.floor(Math.random() * Math.floor(fileList.length))];
  while (lowList.length === 0) {
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListEx =
        fileList[i]
          .toLowerCase()
          .indexOf(
            [
              filterFiles && filterFiles !== "filterFiles"
                ? filterFiles
                : rndPictForm,
            ]
              .join("")
              .toLowerCase(),
          ) > -1;
      if (lowListEx) {
        lowList.push(fileList[i]);
      }
    }
    for (i = 0, l = fileList.length; i < l; i++) {
      var lowListIn = fileList[i]
        .toLowerCase()
        .includes(
          [
            filterFiles && filterFiles !== "filterFiles"
              ? filterFiles
              : rndPictForm,
          ]
            .join("")
            .toLowerCase(),
        );
      if (lowListIn) {
        if (lowList.indexOf(fileList[i]) === -1) {
          lowList.push(fileList[i]);
        }
      }
    }
  }
  // return lowList
  var eFolder = DriveApp.getFoldersByName("pictForms").next();
  var rndFiled = Math.floor(Math.random() * Math.floor(lowList.length));
  var file = lowList[rndFiled];
  var folderFile = eFolder.getFilesByName(file);
  var dataTree = [];
  while (folderFile.hasNext()) {
    var myFile = folderFile.next();
    var myFileUrl = myFile.getUrl();
    var currentFileUrl = FormApp.openByUrl(myFileUrl).getPublishedUrl();
    dataTree.push(currentFileUrl);
  }
  var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
  var filedMain = dataTree[rndFiledMain];
  return filedMain;
}

function lFManager(rndVars) {
  let linkGS = [];
  // --- EFFICIENT DRIVEAPP SEARCH USING DriveApp.searchFiles() ---
  // Construct the search query. 'title contains' searches file names.
  // Use the exact targetFile for the query.
  let searchQuery = 'title contains "' + rndVars + '"';
  console.log(
    "lFManager: Performing DriveApp search with query:",
    searchQuery,
  );

  try {
    let files = DriveApp.searchFiles(searchQuery);

    while (files.hasNext()) {
      let resObj = {};
      let file = files.next();
      let id = file.getId();
      let mType = file.getMimeType()
      resObj.id = id;
      resObj.mType = mType;
      linkGS.push(resObj);
    }
  } catch (e) {
    console.error("lFManager: Error during DriveApp search:", e);
    return null; // Handle search errors gracefully
  }
  return linkGS
}

function driveUrls(fileX) {
  console.log(
    "DEBUG : line 690\ndriveUrls(fileX: " +
      fileX +
      ") ",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\ndriveUrls(fileX)\n!" +
      fileX +
      ", = " +
      !fileX,
  );
  if (typeof fileX !== "undefined") {
    // var file = DriveApp.getRootFolder().getFilesByName(fileX);
    var file = driveManager(fileX);
    // if (file.hasNext()) {
    //   while (file.hasNext()) {
    //     return file.next().getUrl();
    //   }
    // }
    return file;
  } else {
    return null;
  }
}

// var fileBrowser = function (folder) {
//   console.log(
//     autoGlobe.functionRegistry.time +
//       "\n" +
//       arguments.callee.name +
//       "\n!" +
//       file +
//       ", = " +
//       !file,
//   );
//   var fileFiller = function (folder) {
//     console.log(
//       autoGlobe.functionRegistry.time +
//         "\nfileFiller = function (folder):\n" +
//         folder,
//     );
//     var filesObj;
//     while (!filesObj == true) {
//       filesObj = fileMatchManager(folder);
//     }
//     console.log(
//       autoGlobe.functionRegistry.time +
//         "\nfileFiller = function (folder):\nfilesObj.length: " +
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
//       autoGlobe.functionRegistry.time +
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
//           autoGlobe.functionRegistry.time +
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
//         autoGlobe.functionRegistry.time +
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
//         autoGlobe.functionRegistry.time +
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
//         autoGlobe.functionRegistry.time +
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
//       autoGlobe.functionRegistry.time +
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
//       autoGlobe.functionRegistry.time +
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
//     autoGlobe.functionRegistry.time +
//       "\n" +
//       arguments.callee.name +
//       ":\n" +
//       dataTree,
//   );
//   var rndFiledMain = Math.floor(Math.random() * Math.floor(dataTree.length));
//   var filedMain = dataTree[rndFiledMain];
//   console.log(
//     autoGlobe.functionRegistry.time +
//       "\n" +
//       arguments.callee.name +
//       ":\n" +
//       filedMain,
//   );
//   return filedMain;
// };

function fileBrowser(initialFolder, drillDown) {
  // console.log(
  //   "DEBUG: line 903nfileBrowser(initialFolder: " +
  //     initialFolder +
  //     ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfileBrowser(initialFolder, drillDown)\nInitial folder: " +
  //     initialFolder,
  // );

  var selectedFolder = initialFolder ? initialFolder : "Sheets";
  var file = undefined; // Will store the selected file name/ID

  // Determine the folder to start searching in
  if (typeof selectedFolder === "undefined" || selectedFolder === null) {
    // If no folder provided, get all folders and pick a random one
    var allFoldersObj = folderManager(); // Should return an object or array of all folders
    var allFolderNames = [];
    for (var key in allFoldersObj) {
      allFolderNames.push(allFoldersObj[key]);
    }
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\nfileBrowser(initialFolder, drillDown):\nAll folders length: " +
    //     allFolderNames.length,
    // );

    if (allFolderNames.length > 0) {
      selectedFolder =
        allFolderNames[Math.floor(Math.random() * allFolderNames.length)];
    } else {
      console.error("No folders found by folderManager.");
      return null; // Or handle as appropriate
    }
  }
  // If an initialFolder was provided, it remains selectedFolder

  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfileBrowser(initialFolder, drillDown):\nSelected folder for search: " +
  //     selectedFolder,
  // );

  // Function to get files from a given folder
  let getFilesFromFolder = function (folderName) {
    // console.log(
    //   "DEBUG: line 949\ngetFilesFromFolder(folderName: " +
    //     folderName +
    //     ") ",
    // );
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\ngetFilesFromFolder:\nSearching in: " +
    //     folderName,
    // );
    var filesObj = fileMatchManager(folderName); // Should return files in 'folderName'
    if (!filesObj) {
      // Handle case where fileMatchManager returns falsy
      // console.warn(
      //   "fileMatchManager returned no files for folder: " + folderName,
      // );
      return [];
    }
    var filesArray = [];
    for (var key in filesObj) {
      filesArray.push(filesObj[key]);
    }
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\ngetFilesFromFolder:\nFiles found: " +
    //     filesArray.length,
    // );
    return filesArray;
  };

  // Main loop to find a file
  let attemptCount = 0;
  let MAX_ATTEMPTS = 5; // Prevent infinite loops if no files are ever found
  while (!file && attemptCount < MAX_ATTEMPTS) {
    attemptCount++;

    var currentFolderToSearch = selectedFolder; // Start with the chosen folder

    // Get files from the current folder
    var glFiles = getFilesFromFolder(currentFolderToSearch);

    if (glFiles.length > 0) {
      var drillMatch = [];
      drillDown && typeof drillDown === "string"
        ? glFiles.map((fm) => {
            let myFileName = fm.toLowerCase();
            if (myFileName.includes(drillDown?.toLowerCase())) {
              drillMatch.push(fm);
            }
          })
        : null;
      file =
        drillMatch.length > 0
          ? drillMatch[Math.floor(Math.random() * drillMatch.length)]
          : glFiles[Math.floor(Math.random() * glFiles.length)]; // Pick a random file
      // console.log(
      //   formatTime(autoGlobe.functionRegistry.time) +
      //     ":\nRandom file selected: " +
      //     file,
      // );
    } else {
      // If no files in the specific folder, broaden the search or pick a different folder
      // console.log(
      //   formatTime(autoGlobe.functionRegistry.time) +
      //     "\n: No files found in '" +
      //     currentFolderToSearch +
      //     "'. Retrying with a different folder if possible.",
      // );
      // Option 1: Pick a *different* random folder from all available folders
      var allFoldersObj = folderManager();
      var allFolderNames = [];
      for (var key in allFoldersObj) {
        allFolderNames.push(allFoldersObj[key]);
      }
      if (allFolderNames.length > 0) {
        selectedFolder =
          allFolderNames[Math.floor(Math.random() * allFolderNames.length)];
      } else {
        // No folders available at all, break out
        console.error("No folders available to search for files.");
        break;
      }
      // Option 2 (original logic had a global DriveApp search later):
      // For simplicity here, we're trying a different folder. The original code's global search happens *after* a file is chosen.
    }
  }

  if (!file) {
    console.error(
      "Could not find a suitable file after " + MAX_ATTEMPTS + " attempts.",
    );
    return null;
  }

  // Get the actual Drive Folder object
  var eFolder;
  try {
    eFolder = DriveApp.getFoldersByName(selectedFolder).next();
  } catch (e) {
    console.error(
      "Error getting folder '" + selectedFolder + "': " + e.message,
    );
    eFolder = DriveApp; // Fallback to DriveApp if folder not found/accessible
  }

  var dataTree = [];
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     ":\nSearching for file: " +
  //     file,
  // );

  // Search for the specific file
  try {
    var folderFileIterator = eFolder.getFilesByName(file);
    while (folderFileIterator.hasNext()) {
      var myFile = folderFileIterator.next();
      dataTree.push({ name: myFile.getName(), url: myFile.getUrl() });
    }
  } catch (e) {
    console.warn(
      "Error searching in specific folder for file '" +
        file +
        "': " +
        e.message,
    );
  }

  if (dataTree.length === 0) {
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\n: File not found in specific folder. Searching entire Drive.",
    // );
    try {
      var driveFileIterator = DriveApp.getFilesByName(file);
      while (driveFileIterator.hasNext()) {
        var myDriveFile = driveFileIterator.next();
        dataTree.push({
          name: myDriveFile.getName(),
          url: myDriveFile.getUrl(),
        });
      }
    } catch (e) {
      console.error(
        "Error searching entire Drive for file '" + file + "': " + e.message,
      );
    }
  }

  if (dataTree.length === 0) {
    console.error(
      formatTime(autoGlobe.functionRegistry.time) +
        ":\nNo files found matching: " +
        file,
    );
    return null; // No file found
  }

  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     ":\nFound files: " +
  //     dataTree.length,
  // );

  var rndFiledMain = Math.floor(Math.random() * dataTree.length);
  var filedMain = dataTree[rndFiledMain];

  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     ":\nReturning: " +
  //     JSON.stringify(filedMain),
  // );
  return filedMain;
}

var fbTester = function () {
  console.log(
    "DEBUG : line \n(: " + +")\n ",
  );
  var res = fileBrowser("main");
  return res;
};

let fileFold = function(folderX, fileX, time) {
  let executed = autoGlobe.executed;
  var elapsedTime = autoGlobe.functionRegistry.elapsedTimeInSeconds;
  console.log("DEBUG: line 1135\nelapsedTime = " + formatTime(elapsedTime), executed++);
  var fileFree = [];
  var folderXIsValid = autoGlobe.trueVfalse(folderX);
  console.log("DEBUG: line 1138\nfolderXIsValid = " + folderXIsValid, executed++);
  if (!folderXIsValid) {
    return;
  }
  else {
    if (folderXIsValid) {
      // let allFold = autoGlobe.functionRegistry.getFolderList()
      let pyFolder = DriveApp.getFoldersByName(folderX);
      let pyroFolder = false;
      let tree;
      let nameTree = false;
      let myName = false;
      if (pyFolder.hasNext()) {
        pyroFolder = pyFolder.next();
        if (pyroFolder) {
          tree = pyroFolder.getFiles();
          if (tree?.hasNext()) {
            nameTree = tree?.next();
            if (!Array.isArray(nameTree) && typeof nameTree === "objext") {
              try {
                JSON.parse(nameTree);
              } 
              catch (check) {
                console.log(check);
              }
            }
            if (nameTree) {
              myName = nameTree.getName();
              if (myName) {
                fileFree.push(myName);
              }
              else {
              return;
              }
            }
            else {
              return;
            }
          }
        }
        else {
          return;
        }
      }
    } 
    else {
      return;
    }
  }
  return fileFree;
}

var fileManager = function(fileX, folder, time, content, mimeType) {
  // console.log(
  //   "DEBUG: line 1168\nfileManager(fileX: " +
  //     fileX +
  //     ", folder: " +
  //     folder +
  //     ", time: " +
  //     time +
  //     ", content: " +
  //     content +
  //     ", mimeType: " +
  //     mimeType +
  //     ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfileManager = function(fileX, folder, time, content, mimeType)\n!" +
  //     fileX +
  //     ", = " +
  //     !fileX,
  // );
  if (typeof fileX !== "undefined" && typeof folder !== "undefined") {
    // console.log(
    //   "Declaring folderId calling folderIdGlobal(" + folder,
    //   time + ")",
    // );
    var folderId = folderIdGlobal(folder, time);
    // console.log("Declaring folderIdName calling DriveApp.getFileById(" + folderId + ").getName() to get the folder name")
    // var folderIdName = DriveApp.getFolderById(folderId).getName()
    // console.log(
    //   "Declaring file calling DriveApp.getRootFolder().getFilesByName(" +
    //     DriveApp.getFileById(fileX).getName() +
    //     ") to search the root folder for the file",
    // );
    var file = DriveApp.getRootFolder().getFilesByName(
      DriveApp.getFileById(fileX).getName(),
    );
    var elaspeTime = formatTime(autoGlobe.functionRegistry.time);
    if (file.hasNext()) {
      var myFile = file.next();
      var timeToExecute = formatTime(autoGlobe.functionRegistry.timeLeftToExecute);
    }
    if (myFile) {
      // console.log(myFile)
      // console.log(
      //   "calling DriveApp with id of file: " +
      //     myFile.getId() +
      //     " found in root drive - " +
      //     folderId,
      // );
      try {
        var thisFileId = myFile.getId();
        var thisFile = DriveApp.getFileById(thisFileId);
        var thisFolder = DriveApp.getFolderById(folderId);
        thisFile.moveTo(thisFolder);
        Utilities.sleep(2000);
        return;
      } catch (error) {
        Logger.log("Error moving file: " + error.toString());
        console.error("Error moving file: " + error.toString());
        // return;
      }
    } else {
      return driveManager(DriveApp.getFileById(fileX).getName());
    }
  } else {
    // console.log("that function: " + "\nthis function: fileManager = function(fileX, folder, time, content, mimeType)" + "\nmyFile: " + myFile.getName() + "\nelaspeTime: " + elaspeTime + "\ntimeToExecute: " + timeToExecute)
    // DriveApp.getFolderById(folderId).createFile(fileX,content,mimeType)
    return;
  }
}

function fileMatch(fileX, stringArray) {
  console.log(
    "DEBUG : line \n(: " + +")\n ",
  );
  console.log(
    autoGlobe.functionRegistry.time +
      "\nfileMatch(fileX, stringArray)\n!" +
      fileX +
      ", = " +
      !fileX,
  );
  if (fileX) {
    var lenFile = [fileX].join("").length;
    if (lenFile > 0) {
      var search = [fileX].join("").toLowerCase();
      var searchFileStr = search.split(" ");
      var i = 0;
      var l = searchFileStr.length;
    }
    var fileXIndex = [];
    if (Array.isArray(stringArray)) {
      stringArray.map((file) => {
        // var sfi = searchFileStr
        var matchFile = [fileX].join("").toLowerCase();
        var testFile = [file].join("").toLowerCase();
        var fxi = testFile.indexOf(matchFile);
        if (fxi > -1) {
          // var properFile = file
          var myObj = convertToObjects([[file]], [fxi])[0];
          fileXIndex.push(file);
        }
      });
    }
    return fileXIndex;
  } else {
    return;
  }
}

function fileMatchManager(folderX, fileX, time) {
  // console.log(
  //   "DEBUG: line 1319\nfileMatchManager(folderX: " +
  //     folderX +
  //     ", fileX: " +
  //     fileX +
  //     ", time: " +
  //     time +
  //     ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfileMatchManager(folderX, fileX, time)\n!" +
  //     folderX +
  //     ", = " +
  //     !folderX,
  // );
  if (time === "time") {
    time = autoGlobe.functionRegistry.time
  }
  var elapsedTime;
  var fileTree = [];
  if (
    typeof folderX === "undefined" ||
    folderX === null ||
    [folderX].join("").length === 0 ||
    folderX === "folderX"
  ) {
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\nfileMatchManager(folderX, fileX, time):\nfolderX: " +
    //     "\nA: type of folder - " +
    //     typeof folderX +
    //     "\nB: folderX - " +
    //     folderX +
    //     "\nC: folder length - " +
    //     [folderX].join("").length,
    // );
    // console.log(
    //   formatTime(autoGlobe.functionRegistry.time) +
    //     "\nfileMatchManager(folderX, fileX, time):\nD: folder's null value - ",
    // );
    // console.log(
    //   autoGlobe.functionRegistry.elapsedTime +
    //     "\nfileMatchManager(folderX, fileX, time):\n" +
    //     folderX ===
    //     null,
    // );
    var folderX = furtFolder();
    let pyf = DriveApp.getFoldersByName(folderX);
    if (pyf.hasNext()) {
      var pyFolder = pyf?.next();
    }
  } else {
    let pyf = DriveApp.getFoldersByName(folderX);
    if (pyf.hasNext()) {
      var pyFolder = pyf?.next();
    }
  }
  var tree = pyFolder?.getFiles();
  let l;
  // let treeIt = tree?.hasNext()
  if (fileX && fileX !== "fileX") {
    var matchFile = [fileX].join("").toLowerCase();
    while (tree?.hasNext()) {
      var testFile = [tree?.next().getName()].join("").toLowerCase();
      if (testFile.includes(matchFile)) {
        fileTree.push(tree?.next().getName());
      }
    }
  } else {
    // var matchFile = [fileX].join("").toLowerCase();
    while (tree?.hasNext()) {
      // var testFile = [tree?.next().getName()].join("").toLowerCase();
      // if (testFile.includes(matchFile)) {
      l = 1;
      for (var i = 0; i < l; i++) {
        fileTree.push(tree?.next().getName());
      }
      // else {
      //   l=0
      //   return
      // }
      // }
    }
  }
  if (fileTree.length === 0) {
    while (tree?.hasNext()) {
      l = 1;
      for (var i = 0; i < l; i++) {
        fileTree.push(tree?.next().getName());
      }
    }
  }
  if (fileX) {
    var match = fileMatch(fileX, fileTree);
  }
  if (match) {
    return match;
  } else {
    return fileTree;
  }
}

// tree = DriveApp.getFiles();
// tree = pyFolder.getFiles()}
// return fileTree
// else {
//   var tree = DriveApp.getFiles();
//   while (tree?.hasNext()) {
//     fileTree.push(tree?.next().getName())}
//     return fileTree}
// return match
// else {
//   return fileTree}

function folderIdGlobal(folderX, time) {
  // console.log(
  //   "DEBUG: line 1396\nfolderIdGlobal(folderX: " +
  //     folderX +
  //     ", time: " +
  //     time +
  //     ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfolderIdGlobal(folderX, time)\nfolderX is !" +
  //     !folderX +
  //     ", = " +
  //     folderX +
  //     "\ntime is !" +
  //     !time +
  //     ", = " +
  //     time,
  // );
  if (typeof folderX === "undefined") {
    var folderX = furtFolder();
  }
  var tree = DriveApp.getFoldersByName(folderX);
  while (tree?.hasNext()) {
    var elaspeTime = autoGlobe.functionRegistry.time;
    var timeToExecute = autoGlobe.functionRegistry.timeLeftToExecute;
    var myId = tree?.next();
    var id = myId.getId();
    var myFolder = DriveApp.getFolderById(id).getName();
    if (folderX === myFolder) {
      return id;
    }
  }
}

// console.log("Declaring tree with DriveApp.getFolders()")
// console.log("Receiving from DriveApp - " + tree)
// console.log("Declaring myFolder with DriveApp.getFolderById(" + id + ").getName()")
// console.log("myFolder = " + JSON.stringify(myFolder))
// console.log("that function: " + "\nthis function: folderIdGlobal(folderX, time)" + "\nmyFolder: " + myFolder + "\nelaspeTime: " + elaspeTime + "\ntimeToExecute: " + timeToExecute)

function folderMatch(folderX, stringArray) {
  // console.log(
  //   "DEBUG: line 1436\nfolderMatch(folderX: " + folderX +"stringArray: " + stringArray + ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfolderMatch(folderX, stringArray)\n!" +
  //     folderX +
  //     ", = " +
  //     !folderX,
  // );
  if ([folderX].join("").length === 0) {
    var eDrive = folderManager();
    var folderX = eDrive[Math.floor(Math.random() * Math.floor(eDrive.length))];
  }
  var search = [folderX].join("");
  var searchFolderStr = search.toLowerCase().split(" ");
  var i = 0;
  var l = searchFolderStr.length;
  // return console.log(l)
  if ([stringArray].join("").length === 0) {
    var stringArray = folderManager();
  }
  var folderXIndex = [];
  if (Array.isArray(stringArray)) {
    stringArray.map((folder) => {
      // var sfi = searchFileStr
      let xStr = [folder].join("").toLowerCase();
      let xFold = [folderX].join("").toLowerCase();
      let xRes = xStr.includes(xFold);
      if (xRes === true) {
        let fxi = xStr.indexOf(xFold);
        if (fxi > -1) {
          // var properFolder = folder
          let myObj = convertToObjects([[folder]], [fxi])[0];
          folderXIndex.push(folder);
        }
      }
    });
  } else {
    folderXIndex.push(stringArray);
  }
  // Array.isArray(stringArray)
  //   ? stringArray.map((folder) => {
  //       // var sfi = searchFileStr
  //       var xStr = [folder].join("").toLowerCase();
  //       var xFold = [folderX].join("").toLowerCase();
  //       var xRes = xStr.includes(xFold);
  //       if (xRes === true) {
  //         var fxi = xStr.indexOf(xFold);
  //         if (fxi > -1) {
  //           // var properFolder = folder
  //           var myObj = convertToObjects([[folder]], [fxi])[0];
  //           folderXIndex.push(folder);
  //         }
  //       }
  //     })
  //   : folderXIndex.push(stringArray);
  return folderXIndex;
}

function furtFolder(folder) {
  // console.log(
  //   "DEBUG: line 1497\nfurtFolder(folder: " +
  //     folder +
  //     ") ",
  // );
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfurtFolder(folder)\nfolder is !" +
  //     !folder +
  //     ", = " +
  //     folder,
  // );
  autoGlobe.functionRegistry.gTree();
  var tree = autoGlobe.functionRegistry.getFolderList();
  if (folder) {
    var foldersObj = tree[tree?.indexOf(folder)];
    return folder;
  } else {
    var foldersObj = tree;
    var folder =
      foldersObj[Math.floor(Math.random() * Math.floor(foldersObj.length))];
    return folder;
  }
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfurtFolder(folder):\nfoldersObj.length: " +
  //     foldersObj.length +
  //     "\nfoldersObj",
  // );
  // var glFolders = [];
  // for (var key in foldersObj) {
  //   glFolders.push(foldersObj[key]);
  // }
  // console.log(
  //   formatTime(autoGlobe.functionRegistry.time) +
  //     "\nfurtFolder(folder):\nglFolders.length: " +
  //     glFolders.length +
  //     "\nglFolders",
  // );
  // if (
  //   typeof folder === "undefined" ||
  //   folder === null ||
  //   [folder].join("").length === 0 ||
  //   glFolders.indexOf(folder) === -1
  // ) {
  //   var folder =
  //     glFolders[Math.floor(Math.random() * Math.floor(glFolders.length))];
  // }
  // return folder;
}
// if (glFolders.indexOf(folder) === -1) {folder}

function rndUrls() {
  console.log(
    "DEBUG : line 1550\nrndUrls(: ) ",
  );
  // console.log(autoGlobe.functionRegistry.time + "\nrndUrls()");
  var treeRoot = DriveApp.getRootFolder().getFiles();
  var truArray = [];
  while (treeRoot.hasNext()) {
    var trueName = treeRoot.next();
    // console.log(
    //   trueName.getName() +
    //     " || / || " +
    //     trueName.getName()[
    //       Object.keys(trueName.getName())[
    //         Math.floor(
    //           Math.random() *
    //             Math.floor(Object.keys(trueName.getName()).length),
    //         )
    //       ]
    //     ],
    // );
    for (var i = 0, l = trueName.getName().length; i < l; i++) {
      var tmpName = trueName.getName();
      var tmpUrl = trueName.getUrl();
      var rndUrlObj = {
        fileName: tmpName,
        fileUrl: tmpUrl,
      };
      // var temRndName = tmpName[i]
      // truArray.push(tmpName);
    }
    if (rndUrlObj) {
      truArray.push(rndUrlObj);
    }
  }
  var stringedRoot = [truArray][0][
    Math.floor(Math.random() * Math.floor(truArray.length))
  ];
  return stringedRoot;
}

function shareDrive() {
  console.log(
    "DEBUG : line 1613\nshareDrive(: " + +") ",
  );
  console.log(autoGlobe.functionRegistry.time + "\nshareDrive()");
  var dApp = DriveApp;
  var folderIter = dApp.getFolders();
  var driveFiles = [];
  while (folderIter.hasNext()) {
    var folder = folderIter.next();
    var filesIter = folder.getFiles();
    while (filesIter.hasNext()) {
      var file = filesIter.next();
      driveFiles.push([file.getName()]);
    }
  }
  authLogic(driveFiles !== "")
    ? (function () {
        //return driveFiles
        console.log(driveFiles);
      })()
    : (function () {
        console.log("Drive has no files");
      })();
}

function sheetsFileManager(fileX, folder, time) {
  console.log(
    "DEBUG: line 1617\nsheetsFileManager(fileX: " +
      fileX +
      ", folder: " +
      folder +
      ", time: " +
      time +
      ") ",
  );
  // console.log(
  //   autoGlobe.functionRegistry.time +
  //     "\nsheetsFileManager(fileX, folder, time)\nfileX is !" +
  //     !fileX +
  //     ", = " +
  //     fileX +
  //     "\nfolder is !" +
  //     !folder +
  //     ", = " +
  //     folder +
  //     "\ntime is !" +
  //     !time +
  //     ", = " +
  //     time,
  // );
  if (!fileX) {
    var fileX = "sheetsFileManager";
  }
  if (fileX) {
    if (!folder) {
      var folder = "Sheets";
    }
    var folderId = folderIdGlobal(folder, autoGlobe.functionRegistry.start);
    var idToName = SpreadsheetApp.openById(fileX).getName();
    var file = DriveApp.getRootFolder().getFilesByName(idToName);
    while (file.hasNext()) {
      var elaspeTime = autoGlobe.functionRegistry.time;
      var myFile = file.next();
      var timeToExecute = autoGlobe.functionRegistry.timeLeftToExecute;
      if (myFile.getName() === fileX) {
        myFile.moveTo(DriveApp.getFolderById(folderId));
        return;
      }
    }
  } else {
    return;
  }
}

// console.log("that function: " + "\nthis function: sheetsFileManager(fileX, folder, time)" + "\nmyFile: " + myFile.getName() + "\nelaspeTime: " + elaspeTime + "\ntimeToExecute: " + timeToExecute)
// if (myFile.getName() === fileX) {
//     myFile.moveTo(DriveApp.getFolderById(folderId))
//         return}
// else {
//   // DriveApp.getFolderById(folderId).createFile(fileX,content,mimeType)
//   return sheetsMaker(fileX, folder, timeToExecute)}
