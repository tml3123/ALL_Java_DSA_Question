const arr=[1,2,3,4,5]

for(const val in arr){
    console.log(`hi ${val}`);
    
}

//========================maps============================================

const map=new Map()

map.set('IN', 'India')
map.set('I', 'Indi')
map.set('N', 'Idia')

console.log(map);


for(const key of map)
    console.log(key);
    
for(const [key, value] of map)
    console.log(key,'--',value);
    