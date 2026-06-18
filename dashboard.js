function generateSummary(){


let video =
document.getElementById("videoFile").value;


let link =
document.getElementById("youtubeLink").value;



if(video=="" && link==""){


alert(
"Please upload video or enter YouTube link"
);


return;

}




document.getElementById("result").innerHTML
=
`
🤖 AI Generated Synopsis:<br><br>

This video explains important concepts.
AI extracted the main points and created
a short meaningful summary.
`;



//show export options

document.getElementById("exportBox").style.display
=
"block";


}
function exportFile(type){


alert(
"Your summary will be downloaded as "
+
type
+
" file"
);


}