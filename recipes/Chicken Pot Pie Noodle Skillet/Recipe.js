const recipeData = {"title":"Chicken Pot Pie Noodle Skillet","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Chicken Pot Pie Noodle Skillet`,`Main`,`This Chicken Pot Pie Noodle Skillet is classic chicken pot pie transformed into a skillet dish with noodles instead of a crust. Easy delicious weeknight meal!`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative', 'bellyfull.net');

i = new ingredient('');
i.add(285, 'g egg noodles');
i.add(2, ' tbsp unsalted butter');
i.add(1, ' medium sweet onion<note-ref>, diced</note-ref>');
i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
i.add(1.5, ' cups frozen peas and carrots<note-ref>, defrosted</note-ref>');
i.add(0.5, ' tsp cooking salt');
i.add(0.25, ' tsp black pepper');
i.add(2, ' tbsp plain flour');
i.add(1, ' cup low-sodium chicken broth');
i.add(1, ' cup thickened cream');
i.add(1.5, ' cups cooked chicken breast<note-ref>, cut in small cubes</note-ref>');

m = new method('');
m.add('Cook noodles al dente, according to packet directions.');
m.add('In a large skillet, melt the butter over medium-high heat. Stir in the onion, garlic, and peas and carrots; season with the salt and pepper. Cook for about 3 minutes until onions are soft and translucent. Stir in the flour until combined.');
m.add('Pour in the chicken broth and heavy cream; bring to a boil. Reduce to a simmer. Stir occasionally until thickened, about 5 minutes.');
m.add('Drain the pasta and add to the skillet, along with the chicken. Taste and season with a touch more salt and pepper, if necessary. Serve hot and enjoy!');

n = new nutrition();
n.energy = '445kcal';
n.protein.v = '20g';
n.fat.v = '22g';
n.sfat.v = '12g';
n.chol.v = '133mg';
n.carbs.v = '41g';
n.sugar.v = '1g';
n.fibre.v = '2g';
n.Fe.v = '1.8mg';
n.Na.v = '284mg';
n.K.v = '336mg';
n.Ca.v = '59mg';
n.vitA.v = '4,055IU';
n.vitC.v = '4.5mg';
n.show();



