let num = 98765;
  let strNum = num.toString();
  console.log(strNum)

  let array = strNum.split("")
  let reversedArr = array.reverse("")
  console.log(reversedArr)

  let reversedStr = reversedArr.join("")
  let reversedNum = Number (reversedStr)
  console.log(reversedNum)