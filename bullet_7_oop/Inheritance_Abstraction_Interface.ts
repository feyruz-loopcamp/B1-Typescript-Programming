export abstract class Shape {

    // there is a default contructor if no Explicit contructor defined 
    //constructor () {
    //
    //}


    // Abstract methods -> do not have method body 
    // Abstraction: focuses on WHAT not HOW  
    // WHAT is method name and return 
    // HOW is the method body - and may change the implementation from different child classes 
    public abstract calculatePerimeter (item: number): void;

    public abstract calculateArea (): number;

    public reach (): void {
        console.log("From Parent...");
    } 

}

// Interface is another way of ABSTRACtiON
export interface Volume {
    calculateVolume(): number; 
}

interface Feeling {
    
}

export class Rectangular extends Shape {
    public width!: number; 
    public length!: number;

    constructor(width: number, length: number) {
        super();  // CHILD class CONSTRUCTOR MUST call paret class constructor 
        this.width = width;
        this.length = length; 
    }

    public calculatePerimeter (): number {
        return 2 * (this.width + this.length);
    }

    public calculateArea (): number {
        return this.width * this.length;
    }
}

export class Circle extends Shape {
    public radius !: number; 

    constructor (radius:number){
        super();
        this.radius = radius; 
    }

    public calculatePerimeter (): number {
        return 2 * this.radius * Math.PI;
    }

    public calculateArea (): number {
        return Math.pow(this.radius, 2) * Math.PI;
    }

    public reach (): void {
        console.log("From Child...");
    } 
}

export class Square extends Shape{
    public side!: number;

    constructor(side: number) {
        super();
        this.side = side;
    }

    public calculatePerimeter(): number {
        return 4 * this.side;
    }

    public calculateArea(): number {
        return Math.pow(this.side, 2);
    }
}

export class Cube extends Shape implements Volume {
    public side!: number;

    constructor(side: number) {
        super(); 
        this.side = side;
    }

    public calculatePerimeter(): number {
        return 6 * Math.pow(this.side, 2);
    }

    public calculateArea(): number {
        return Math.pow(this.side, 3);
    }

    public calculateVolume(): number {
        return Math.pow (this.side, 3); 
    }
}

export class Cylinder extends Shape implements Volume, Feeling {
    public radius!: number;
    public height!: number;

    constructor(radius: number, height: number) {
        super();
        this.radius = radius;
        this.height = height;
    }

    public calculatePerimeter(): number {
        return 2 * Math.PI * this.radius * (this.radius + this.height);
    }

    public calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2) * this.height;
    }

    public calculateVolume(): number {
            return Math.PI * Math.pow(this.radius, 2) * this.height;
    }
}





/*

                                                    Shapge                                                  interface Volume
                                                        - calculatePerimeter                                    - calculateVolume
                                                        - calculateArea



Rectangular              Circle                    Square                   Cube                    Cylinder
    - width                 - radius                    - side                  - Side                  - radius
    - length                                                                                            - height
    - constructor           - constructor               - constructor           - constructor           - constructor
    - calculatePerimeter    - calculatePerimeter        - calculatePerimeter    - calculatePerimeter    - calculatePerimeter
    - calculateArea         - calculateArea             - calculateArea         - calculateArea         - calculateArea

*/


let rec1 = new Rectangular (3, 5);
rec1.calculatePerimeter()

//let shpa1 = new Shape();  // You canNOT create an object of ABStrACt class
