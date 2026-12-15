//Modules in TS

//In typescript ,each and every file is treated as Independent component.whenever we want to share data or function from one file to other ,we want to convert this file as module and we have to export the data

//when ever we want to export or import the data in javascript or type script ,first we need to make some changes in configuration file

//in package.json all the external files we are gong to install is maintained

//{
//type:"module"; 
//}

//in the tsconfig.json file,we need to set "allowImportingTsExtensions" to true and no Emit to true
//{
//"allowImportingTsExtensions"=true,
// noEmit:true,
//}