const recipeData = {"title":"One Pot Chinese Chicken & Rice","version":"2.3.1","type":"Main","meal":["Main","Rice"],"style":[],"diet":["Lactose Free","Nut Free"],"hero":["Chicken Thigh","Rice"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`One Pot Chinese Chicken & Rice`,`Main`);
	h.add('It’s like fried rice and Chinese chicken made in one pot! If you can’t find Chinese broccoli, see notes for how to make with other vegetable options. A terrific quick and easy dinner!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' tbsp oil');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' tsp ginger','grated');
	i.add(1, ' onion','finely chopped');
	i.add(500, 'g chicken thighs','skinless, boneless, halved, note 1');
	i.add(1, ' bunch Chinese broccoli','with thick stems, note 2');

i = new ingredient('Rice:');
	i.add(180, 'g uncooked white rice','note 3');
	i.add(375, 'ml  chicken broth','low salt');

i = new ingredient('Sauce:');
	i.add(2, ' cloves garlic','chopped');
	i.add(2, ' tbsp shaoxing wine','note 4');
	i.add(3, ' tbsp oyster sauce','or Hoisin');
	i.add(1.5, ' tbsp dark soy sauce','note 5');
	i.add(0.25, ' tsp white pepper','or black');

i = new ingredient('Garnish:');
	i.add('Green onion','sliced');
	i.add('Sesame seeds');

m = new method();
	m.add('Mix Sauce ingredients in a large bowl. Add the chicken and set aside to marinate for 10 minutes or overnight.');
	m.add('Cut Chinese broccoli stems into 2.5cm pieces. <note-ref>leafy part 5cm pieces.</note-ref>');
	m.add('Heat oil in a large pot over medium high heat. Remove chicken from marinade, shaking off excess. <note-ref>RESERVE the marinade!</note-ref> Cook 90 seconds on each side until golden. <note-ref>Don’t let them burn!</note-ref> Remove chicken onto plate.');
	m.add('Add onion, garlic and ginger, cook for 2 minutes until tinged with gold. <note-ref>Add a touch of oil if pot is dry.</note-ref>');
	m.add('Add rice, stir to coat grains in oil. Add broth, reserved Marinade and Chinese broccoli stems and stir.');
	m.add('Place chicken across the top, pour in juices pooled on plate. Cover, bring to a simmer then lower heat to medium. Cook for 12 -15 minutes or until liquid is absorbed. <note-ref>Tilt the pot to check.</note-ref>');
	m.add('Remove from heat. Working quickly, scatter Chinese broccoli leaves across surface, clamp lid back on.');
	m.add('Rest for 10 minutes. Remove lid, toss rice and serve, garnished with sesame seeds and green onions. <note-ref>A dollop of your favourite chilli paste wouldn’t go astray either!</note-ref>');

n = new notes();
	n.add('Chicken breast can also be used but try to marinate for at least 20 minutes or overnight (will keep it juicier). Cut each breast in half horizontally to make 2 thin steaks then cut those in half (to make similar shape to halved thighs).');
	n.add('Chinese Broccoli is also known as Gai Lan. Try to get ones with thick stems so they don’t become overly soft when cooked in with the rice. If yours are thin, scatter them on top of the chicken instead of stirring into the liquid.');
		n.write('Other Vegetables:');
			n.sub('<atrong>Other Asian greens like pak choy, bok choi etc.:</strong> Cut per recipe but scatter across top of chicken, do not stir into liquid (because they’re more delicate so will cook to mush if mixed in liquid).');
			n.sub('<strong>Frozen or fresh diced veg:</strong> stir into liquid and cook per recipe.');
			n.sub('<strong>Cauliflower:</strong> stir into liquid and cook per recipe.');
	n.add('Any ordinary white rice is suitable for this recipe. Long grain, medium grain, short grain, Japanese rice, sushi rice, jasmine, basmati. Long grain, jasmine and basmati will yield the fluffiest rice, the others are a bit stickier as they are supposed to be.');
		n.write('Recipe is NOT suitable for paella or risotto rice.');
		n.write('Brown rice will require the following adjustments:');
			n.sub('Add extra &frac12; cup of water, do not add stems or chicken in.');
			n.sub('Cover and cook rice for 30 minutes on low. Stir through stems and top with chicken.');
			n.sub('Cover and cook 10 minutes, remove from heat, follow recipe to wilt leafy part and stand 10 minutes before serving,');
	n.shaoxing();
	n.soySauce();

n = new nutrition();
	n.energy.cals = 451;
	n.fat.g = 10;
	n.sfat.g = 1;
	n.chol.mg = 118;
	n.Na.mg = 1002;
	n.K.mg = 970;
	n.carbs.g = 56;
	n.fibre.g = 5;
	n.sugar.g = 6;
	n.protein.g = 34;
	n.vitA.IU = 975;
	n.vitC.mg = 138.1;
	n.Ca.mg = 113;
	n.Fe.mg = 2.9;
n.show();


