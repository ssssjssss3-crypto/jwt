import figlet from "figlet";

async function doStuff() {
  const text = await figlet.text("SOJIN");
  console.log(text);
}

doStuff();

