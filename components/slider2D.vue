<script setup>

  const testDrag = (event) => {
    const rect = event.target.getBoundingClientRect()
     var x = event.clientX - rect.left; //x position within the element.
      var y = event.clientY - rect.top;  //y position within the element.
      console.log("Left? : " + x + " ; Top? : " + y + ".");
      event.target.style.left = x
      event.target.style.top = y
    
  }
</script>

<style>
  #markerbounds {
    margin: auto;
    position: relative;
    width: 100px;
    height: 100px;
    border: 1px solid red;
  }

  #box {
    margin: auto;
    background-color: lightsteelblue;
    position: absolute;
    top: 0;
    left: 0;
  }

  #marker {
    position: relative;
    background-color: brown;
    border-radius: 100px;
    width: 10px;
    height: 10px;
  }

  #coord {
    font-family: serif;
    font-size: 14px;
    margin: 0px;
  }
</style>

<template>
  <div id="widget">
  <div id="markerbounds">
    <div id="box" @drag="testDrag" draggable="true">
      <div id="marker" ></div>
    </div>
  </div>
  <div>
    <p id="coord"></p>
  </div>
</div>
</template>