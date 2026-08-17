console.log('starting');

const pauseForMs = (ms) => {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
};

pauseForMs(5000).then(() => {
    console.log('1 second has passed!');
});

