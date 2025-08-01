// if ,else -> nuhtsul shalgah /ih bnu ? baga bnu ? tentsuu bnu shalgah 
// >, <, ==, >=, <=, != 
var nas = 15;
if(18>nas){
	console.log("Nasand hureegui ");
}else{
	console.log("nasand hursen")
}
var une = 51000;
if(50000>une){
	console.log("haymdhan  baraa");
	
}else{
	console.log("unetei baraa ")
	
}

var too1 = 6, too2= 9;
if(too1<too2){
	console.log(too2+"ih");
}else if (too1==too2){
	console.log ("tenstuu bn");
}else{
	console.log(too1+"ih");
}

var too=-7 ;
if(0>too){
	console.log("surug too")
	
}else{
	console.log("eyreg too")
}

var too=7;
if(too%2==0){
	console.log("tegsh too");
	
}else{
	console.log("sondgoi too");
}

// && - and -bas
// || - or -esvel

var tsag=25
if(tsag>=6 && tsag<=12){
	console.log("ugluunii mend")
}else if(tsag>=12 && tsag<=18){
	console.log("udriin mend")
	
}else  if(tsag>=18 && tsag <=24) {
	console.log("oroin mend")
}else if (tsag<0 || tsag >24){
	console.log("tiim stag baihgui")
}

var a=1
var b=1
var c=1
if ( a>b && a>c){
	console.log("a too ih")
	
}else if ( b>a && b>c){
	console.log("b too ih")
}else if ( c>a && c>b){
	console.log("c too ih")
}else if ( a==b==c ){
	console.log("3 too tentsuu")
}
	
var dun = -185
if (dun>=0 && dun<=50){
	console.log("F")
}else if (dun>50 && dun<=60){
	console.log("f")
}else if (dun>60 && dun<=70){
	console.log("d")
}else if (dun>70 && dun<=80){
	console.log("c")
}else if (dun>90 && dun<=100){
	console.log("a")
}else if (dun>100 || dun<0){
	console.log("tiim dun baihgui")
}

	

alert("Ta hicheelee hiigeed surguuliasaa oroi garsan");
alert("gerluugee harih yostoi");
alert("tanii araas hun dagasan");
alert("tand 2 songolt baigaa ");
var songolt = prompt ("hurdan yavdag haranhui zam/udaan yavdag gereltei zam");
if(songolt=="hurdan yavdag haranhui zam"){
	alert("taniig dagaj baisan hun taniig hooj ehlev")
	var songolt2=prompt("zodoldoh/zugtah");
	if(songolt2=="zodoldoh"){
		alert("taniig hooj baisan hun hutagatai baisan")
		alert("tegeed ta hutagluulj uhsen")
	}else if(songolt2=="zugtah"){
		alert("ta hurdan zugtaj chadsan uchir ayulgui gerte harisan")
		alert("bayr hurgey ta yallaa")
	}
}else if(songolt=="udaan yavdag gereltei zam"){
	alert("gereltei bas olon huntei baisan ta aigaagui")
	alert("gehdee ter hun dagasaar baisan");
	var songolt=prompt("eco bike tureesleh/yamar negen hun ruu zalgaj tuslamj huseh");
	if(songolt=="eco bike tureesleh"){
		alert("tanii dansnii uldegdel 0 tugrug baisan")
		alert("ta hugatsaa aldaj huuj baisan hund hutagluulj uhsen")
		
	}else if(songolt=="yamar negen hun ruu zalgaj tuslamj huseh ")
	alert("hen ruu zalgah ve")
	var songolt1=prompt("aav ruu zalgah/tsagdaa ruu zalgah");
	if (songolt1=="aav ruu zalgah"){
		alert("ta negjgui baisan")
		alert("udalgui ta yadarch huuj baisan hund barigdsan")
	}else if(songolt1=="tsagdaa ruu zalgah"){
		alert("zamiin tugjrel ih baisan uchir udsan")
		alert("gehdee taniig barigdhaas umnu irsen ")
		alert(" aluurchniig barivchilsan")
		alert(" tegeed ta gerluugee ayulgui hurguulsen")
		alert("bayr hurgey ta yallaa")
	}
}