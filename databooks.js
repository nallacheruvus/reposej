const { Books } = require("./books");

function retBooks() {
    let arr1 = ['satish diaries', 'smita ops apps', 'gayatri travels', 'james adventures', 'hameed pilgrimage'];
    let arr2 = ['satish', 'smita', 'gayatri', 'james', 'hameed'];
    let lArr = [];
    for (let i = 0; i < arr1.length; i++) {
        lArr.push(new Books(arr1[i], arr2[i]));
    }
    return lArr;
}

module.exports.retBooks = retBooks;