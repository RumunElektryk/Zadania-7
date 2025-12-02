
class UserStateManager {
    constructor(initialUser) {
        this.user = this._deepCopy(initialUser);
        this.history = [this._deepCopy(initialUser)];
        this.currentIndex = 0;
    }

    _deepCopy(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    updateUser(changes) {
        const newUser = this._deepCopy({ ...this.user, ...changes });
        this.history = this.history.slice(0, this.currentIndex + 1);
        this.history.push(newUser);
        this.currentIndex++;
        this.user = newUser;
    }


    getUser() {
        return this._deepCopy(this.user);
    }

    undo() {
        if (this.canUndo()) {
            this.currentIndex--;
            this.user = this._deepCopy(this.history[this.currentIndex]);
        }
    }

    redo() {
        if (this.canRedo()) {
            this.currentIndex++;
            this.user = this._deepCopy(this.history[this.currentIndex]);
        }
    }

    getHistory() {
        return this.history.map(state => this._deepCopy(state));
    }

    canUndo() {
        return this.currentIndex > 0;
    }

    canRedo() {
        return this.currentIndex < this.history.length - 1;
    }

    compareStates(index1, index2) {
        const state1 = this.history[index1];
        const state2 = this.history[index2];
        const differences = {};

        const allKeys = new Set([...Object.keys(state1), ...Object.keys(state2)]);
        for (let key of allKeys) {
            if (JSON.stringify(state1[key]) !== JSON.stringify(state2[key])) {
                differences[key] = { old: state1[key], new: state2[key] };
            }
        }
        return differences;
    }
}

// tu są testy
const initialUser = {
    id: 1,
    name: "Jan Kowalski",
    email: "jan@example.com",
    preferences: { theme: "light", notifications: true }
};

const manager = new UserStateManager(initialUser);
manager.updateUser({ name: "Janek Kowalski" });
manager.updateUser({ email: "janek@example.com" });
manager.updateUser({ preferences: { theme: "dark", notifications: true } });
manager.updateUser({ name: "Jan Kowal" });
manager.updateUser({ preferences: { theme: "dark", notifications: false } });

console.log("Historia po 5 zmianach:", manager.getHistory());

manager.undo();
manager.undo();
console.log("Po cofnięciu 2 razy:", manager.getUser());

manager.updateUser({ email: "kowal@example.com" });
console.log("Po nowej aktualizacji:", manager.getUser());
console.log("Historia po obcięciu:", manager.getHistory());

console.log("Porównanie stanu 0 i 2:", manager.compareStates(0, 2));

const historyCopy = manager.getHistory();
historyCopy[0].name = "Zmieniony";
console.log("Oryginalna historia po modyfikacji kopii:", manager.getHistory());
