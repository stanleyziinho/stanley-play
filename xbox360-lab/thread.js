self.onmessage=e=>{let a=new Int32Array(e.data);for(let i=0;i<100000;i++)Atomics.add(a,0,1);self.postMessage('ok');};
