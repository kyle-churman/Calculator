import random

class Hat:
    def __init__(self):
        self.houses = ["Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"]

    def sort(self, name):
        return f"{name} is in {random.choice(self.houses)}"
    

hat = Hat()
print(hat.sort("Harry"))