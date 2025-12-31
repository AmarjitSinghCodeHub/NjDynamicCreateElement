"use client"
import React from 'react'

const page = () => {

  const colorList =["#FE6F5E","#ACE1AF","#DE3163","#74C365","#F2003C","#E8AC41",
      "#FFE5B4","#F1B42F","#CC7F3B","#DDD06A","#D1E231"];
  
  let i=0;
  
  const ShowTips=()=>{   
    let xPos =0;
    let yPos=0;
    const tipDiv=document.createElement('div');
    tipDiv.innerHTML="Hello Folks";
    tipDiv.className="tipsDiv";
    xPos=(Math.floor(Math.random() * (801)) + 200) + (tipDiv.clientWidth * Math.floor(Math.random() * (i)));
    yPos=(Math.floor(Math.random() * (601)) + 100) + (tipDiv.clientHeight * Math.floor(Math.random() * (i + i)));
    tipDiv.style.top=yPos + 'px';
    tipDiv.style.left=xPos + 'px';
    tipDiv.style.transform='rotate(60deg)';
    //tipDiv.style.transitionDelay='400ms';
  //  tipDiv.style.transition='all 400ms';
    tipDiv.style.backgroundColor=colorList[i++];

    console.log(colorList[i]);

    i=(i <= colorList.length) ? i++ :0;

    document.body.appendChild(tipDiv);

    console.log('x' + xPos + 'y' + yPos);
    console.log('client H ' + tipDiv.clientHeight + 'client W' + tipDiv.clientWidth);
 
  }


  return (
    <>
      <div className='divCenterContent'>
      <button className='btn' onClick={ShowTips}>Show</button>
      </div>
    </>
  )
}

export default page