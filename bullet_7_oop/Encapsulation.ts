// Encapsulation: Hide the data from direct access 
// and give if indirect access needed.
class Item {
    private itemName!: string; // by PRIVATE access modifiers we have restricted the access
    private itemPrice!: number;  

    constructor (itemName: string, itemPrice: number){
        this.itemName = itemName;
        this.itemPrice = itemPrice;
    }

    // INDIRECT access with CONDITIONS - GETTER and SETTER
    // GETTER method for itemPrice
    public getItemPrice (): number {
        return this.itemPrice; 
    }

    // SETTER method for itemPrice
    public setItemPrice (itemPrice: number): void{
        if (itemPrice > 0){
            this.itemPrice = itemPrice;
        } else {
            throw Error ("item price can not be less than 0");
        }
        
    }


}


let item1 = new Item ("Pen", 1); 
console.log(item1); // Console log the object direclty will give object info. [.toString() -  from java]

//item1.itemPrice = 3; 
//console.log(item1); 


//item1.itemPrice = -2;  // Problem: current it can be accessed DIRECLTY and assign anything. 
//console.log(item1); 

console.log(item1.getItemPrice());

try {
    item1.setItemPrice(-3);
} catch (e: any) {
    console.log(e.message);
}

console.log(item1.getItemPrice());


