function combineUsers(...arrays){
    let result =[];

    for (let i =0; i< arrays.length; i++){
        for (let j = 0; j< arrays[i].length; j++) {
            result.push(arrays[i][j]);
        }
    }

    return result;
}

console.log(
    combineUsers(
        ["Calvin" , "Shinny"],
        ["Mike" , "Shan"],
        ["Tom"]
    )
);