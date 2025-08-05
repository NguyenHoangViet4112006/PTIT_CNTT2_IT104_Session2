const checEndString =(longStr, shortStr)=> longStr.endsWith(shortStr);
console.log(checEndString("Hello, World", "Hello"));
console.log(checEndString("Hi there", "there"));