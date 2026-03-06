document.querySelector('button').addEventListener('click', async function (evt) {
  console.log('button clicked');
  const button = evt.target;

  // Mark button as disabled
  button.disabled = true;

  // await 2 seconds
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mark button as enabled
  button.disabled = false;
});
