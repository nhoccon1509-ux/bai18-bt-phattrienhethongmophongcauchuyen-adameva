class Apple {
    #weight = 10;
    getWeight() {
        return this.#weight;
    }
    decreaseWeight(){
        if (this.#weight > 0) {
            this.#weight--;
        }
    }
}
class Human {
    constructor(name, gender, weight){
    this.name = name;
    this.gender = gender;
    this.weight = weight;
}
    say(words) {
        console.log(`${this.name}: ${words}`);
    }
    eat(apple){
        if (apple.getWeight() > 0) {
            apple.decreaseWeight ();
            this.weight++;
        } else {
            console.log ("Quả táo đã hết")
        }
    }

    checkApple(apple) {
        console.log(`Khối lượng táo: ${apple.getWeight()}`);
    }

    getName() {
        return this.name;
    }

    getGender() {
        return this.gender;
    }

    getWeight() {
        return this.weight;
    }
}

// Khởi tạo
const apple = new Apple();

const adam = new Human("Adam", "Nam", 70);
const eva = new Human("Eva", "Nữ", 50);

// Adam và Eva nói
adam.say("Xin chào!");
eva.say("Chúng ta cùng ăn táo nhé!");

// Ăn táo cho đến khi hết
while (apple.getWeight() > 0) {
    adam.eat(apple);

    console.log(
        `Táo còn: ${apple.getWeight()} | Adam: ${adam.getWeight()} | Eva: ${eva.getWeight()}`
    );

    if (apple.getWeight() === 0) break;

    eva.eat(apple);

    console.log(
        `Táo còn: ${apple.getWeight()} | Adam: ${adam.getWeight()} | Eva: ${eva.getWeight()}`
    );
}

console.log("\n=== KẾT QUẢ CUỐI CÙNG ===");
console.log(`Táo còn: ${apple.getWeight()}`);
console.log(`Adam nặng: ${adam.getWeight()}`);
console.log(`Eva nặng: ${eva.getWeight()}`);