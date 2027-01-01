const recipeData = {"title":"Chicken Curry","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Chicken Curry`,`Main`,`This is a Western style curry, and it’s the easiest chicken curry I know how to make with the least ingredients possible without sacrificing tastiness! Very mild, not spicy at all (assuming curry powder is mild).`);

i = new info('Prep Time', '8 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(1.5, ' tbsp vegetable/canola oil');
	i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(2, ' tsp ginger<note-ref>, grated</note-ref>');
	i.add(0.5, ' onion<note-ref>,finely chopped</note-ref>');
	i.add(500, 'g chicken thigh<note-ref>, sliced, Note 1</note-ref>');
	i.add(2.5, ' tbsp curry powder<note-ref>, Note 2</note-ref>');
	i.add(270, 'ml coconut milk');
	i.add(375, 'ml  chicken stock<note-ref>, low sodium</note-ref>');
	i.add(0.5, ' tsp salt');
	i.add(0.75, ' cup frozen peas');
	i.add(0.25, ' cup coriander/cilantro leaves<note-ref>, chopped</note-ref>');


m = new method('');
	m.add('Heat oil in a skillet over medium high heat. Cook garlic, ginger and onion for 3 minutes until onion is translucent.');
	m.add('Add chicken and cook until it it changes from pink to white.');
	m.add('Add curry powder and cook for 2 minutes.');
	m.add('Add coconut milk and chicken stock. Stir, lower heat to medium and cook, simmering rapidly, for 10 minutes until sauce reduces and thickens.');
	m.add('Add peas and salt. Cook for a further 2 minutes, then taste to see if it needs more salt. Garnish with coriander.');
	m.add('Serve over rice, noodles or mashed potato.');

n = new notes();
	n.add('Skinless boneless chicken thigh is best because it stays juicy even after the required simmering time. ');
n.label('Substitutions:');
	n.add('<strong>Chicken breast:</strong> Sprinkle with 2 tsp extra curry powder plus pinch of salt and pepper. Sear first in a bit of oil then remove (no need to cook through). Follow recipe - fry off curry with just the onion. Add breast back in towards end of sauce simmering, just to finish cooking.');
	n.add('<strong>Shrimp/prawns or fish pieces:</strong> As above with breast.');
	n.add('<strong>Other proteins (beef, turkey, lamb, pork):</strong> Use a quick cooking cut that’s tender and juicy, slice or dice. Follow chicken breast steps.');
	n.add('<strong>Vegetables:</strong> Add into sauce based on cooking time.');
	n.add('Any brand of curry powder is fine, I use Clives and Keens. Use Mild, or Hot for spicy! Different brands have different saltiness, so taste sauce at end to see if it needs more salt.');
	n.add('Full fat coconut milk has better coconut flavour and is creamier. Light is ok but add 2 tsp cornflour, mixed with splash of water, to thicken sauce slightly.');

n = new nutrition();
	n.energy.cals = 383;
	n.protein.g = 29;
	n.fat.g = 25;
	n.sfat.g = 14;
	n.chol.mg = 118;
	n.carbs.g = 10;
	n.sugar.g = 2;
	n.fibre.g = 2;
	n.Fe.mg = 4.8;
	n.Na.mg = 295;
	n.K.mg = 665;
	n.Ca.mg = 55;
	n.vitA.IU = 270;
	n.vitC.mg = 13.4;
n.show();



