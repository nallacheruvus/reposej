const { Logins } = require("./logins");

function retLogins() {
    let arr1 = ['satish', 'smita', 'gayatri', 'james', 'hameed'];
    let arr2 = ['satish@123', 'smita@123444', 'gayatri@123333', 'james@123123', 'hameed@123432'];
    let lArr = [];
    for (let i = 0; i < arr1.length; i++) {
        lArr.push(new Logins(arr1[i], arr2[i]));
    }
    return lArr;
}



module.exports.retLogins = retLogins;