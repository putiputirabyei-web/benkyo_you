const showHelloButton = document.getElementById("show-hello");
const helloModal = document.getElementById("hello-modal");

if (!(showHelloButton instanceof HTMLButtonElement)) {
  throw new Error('The "show-hello" button was not found.');
}

if (!(helloModal instanceof HTMLDialogElement)) {
  throw new Error('The "hello-modal" dialog was not found.');
}

showHelloButton.addEventListener("click", () => {
  helloModal.showModal();
});