function canIterate(obj) {
  if (obj == null) { 
    return false;
  }
  return typeof obj[Symbol.iterator] === 'function';
}

console.log('canIterate(new Map()):', canIterate(new Map())); 
console.log('canIterate(10):', canIterate(10)); 

