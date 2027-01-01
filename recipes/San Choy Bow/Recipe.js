const recipeData = {"title":"San Choy Bow","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`San Choy Bow`,`Side`,`One of my favourite starters at Chinese restaurants, the ultimate (almost) carb free healthy dish of all time! It all comes down to the Sauce - with a great Sauce, you can change up the filling to your taste. I’ve copied the filling served by Chinese restaurants but feel free to substitute with other vegetables or make it entirely meat free (this is a great recipe to make vegetarian).`);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '5 min');

 i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Filling:');
i.add(1, ' tbsp peanut oil');
i.add(1, ' clove garlic<note-ref>, minced');
i.add(0.5, ' tsp ginger<note-ref>, minced');
i.add(300, 'g pork mince<note-ref>, note 3');
i.add(0.5, ' onion<note-ref>, finely chopped');
i.add(1, ' small carrot<note-ref>, finely chopped');
i.add(100, 'g water chestnuts<note-ref>, drained and finely chopped');
i.add(5, ' baby corn<note-ref>, finely chopped, note 4');
i.add(5, ' mishrooms<note-ref>, finely chopped, shiitake is best, I use Swiss Brown');

i = new ingredient('Sauce:');
i.add(1.25, ' tsp cornflour + 1 tbsp water<note-ref>, mixed');
i.add(2, ' tbsp water');
i.add(1.5, ' tbsp light soy sauce<note-ref>, note 1');
i.add(1, ' tsp dark soy sauce<note-ref>, note 1');
i.add(2, ' tbsp oyster sauce');
i.add(1, ' tsp sesame oil');
i.add(2, ' tbsp Shaoxing wine<note-ref>, note 2');
i.add(1, ' tsp sugar<note-ref>, optional');

i = new ingredient('To Serve:');
i.add(8, ' large lettuce leaves<note-ref>, preferably soft, note 5');
i.add('Crushed peanuts');
i.add('Finely sliced scallions/shallots');

m = new method('');
m.add('Mix cornflour with 1 tbsp water until lump free. Then add remaining Sauce ingredients and mix.');
m.add('Heat oil in a wok or large skillet over high heat. Add garlic and ginger, give it a quick stir then add onion.');
m.add('Cook for 1 minute then add pork. Cook pork until it turns white.');
m.add('Add all the vegetables. Cook for 2 minutes until the carrot is softened and pork is cooked through.');
m.add('Add Sauce and cook for 1 &frac12; minutes or until it thickens and glossy, coating the Filling.');
m.add('Transfer Filling into serving bowl. Lay out lettuce leaves, peanuts and scallions on the side.');
m.add('To serve, spoon some Filling into a lettuce leaf. Top with peanuts and scallions, bundle it up and enjoy!');

n = new notes();
n.add('Light soy sauce adds the salt and the dark soy sauce adds a touch of colour. You can sub the dark soy with more light soy sauce, or just sub both the light and dark with ordinary soy sauce. The filling will just be a bit lighter in colour. Don’t just use all dark soy sauce - flavour is way too strong - or with a thick sweet soy sauce like kecap manis.');
n.add('Substitute Shaoxing wine with Mirin or dry sherry. For a non alcoholic option, use chicken broth/stock (low sodium) in place of the Chinese wine AND water in the Sauce.');
n.add('Protein - Also great with chicken but I prefer pork because it’s not as lean and has slightly more flavour. Chinese restaurants typically use pork. Never seen it with beef or lamb! Can also sub with 2&frac12; cups of chopped veggies of choice.');
n.add('Water chestnuts are a key ingredient in San Choy Bow as served at Chinese restaurants here in Australia, but can be skipped. They have a natural light flavour, but it’s the texture that is unique - a fresh crunchiness. Nowadays these are sold in both the Asian and canned vegetable section of major supermarkets.');
n.add('Lettuce is typically served at Chinese restaurants using crisp iceberg lettuce leaves which are cut into neat rounds so they are all the same size. My preference is to use soft lettuce leaves like Butter Lettuce or Bibb Lettuce because iceberg has a tendency to crack when rolled to eat, causing juices to run out. I used Baby Gem Lettuce which come in twin packs at Woolworths.');
n.add('I use 2&frac12; cups of chopped vegetables. You can substitute with whatever chopped vegetables you want, though I urge you to stick with the onion. The meat can be substituted with 2&frac12; cups of any vegetable or chopped firm tofu. For a super quick version, make this with pork + frozen diced vegetables. Works a treat! This recipe makes enough for 3 as a main (4 if it’s 2 adults and 2 kids) or around 6 as a starter.');

n = new nutrition();
n.energy = '253cal';
n.protein.v = '22.5g';
n.fat.v = '7.8g';
n.sfat.v = '1.7g';
n.chol.v = '52mg';
n.carbs.v = '24.3g';
n.sugar.v = '4.8g';
n.fibre.v = '2.5g';
n.Fe.rdi = '27%';
n.Na.v = '726mg';
n.K.v = '745mg';
n.Ca.rdi = '3%';
n.vitA.rdi = '51%';
n.vitC.rdi = '24%';
n.show();


