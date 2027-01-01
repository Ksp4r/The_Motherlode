const recipeData = {"title":"Healthy Parmesan Garlic Crumbed Fish","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Healthy Parmesan Garlic Crumbed Fish`,`Main`,`Packed generously with a thick, crunchy coating of parmesan and garlic breadcrumbs, this is one fish that everyone is sure to love. Using this recipe, you’ll get perfectly golden crumbs and perfectly cooked fish every time. And the clincher? it’s on the table in just over 10 minutes. I made this using perch fillets (skin off) but you can use any firm white fish fillets.`);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '7 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(4, ' x 150g firm white fish fillets<note-ref>, skin off, room temperature</note-ref>');
i.add(4, ' tbsp Dijon mustard<note-ref>, sub mayonnaise</note-ref>');
i.add('Olive oil spray');
i.add('Salt and pepper');

i = new ingredient('');
i.add(1, ' cup panko breadcrumbs');
i.add(2, ' tbsp parsley<note-ref>, finely chopped</note-ref>');
i.add(60, 'g parmesan<note-ref>, finely grated</note-ref>');
i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
i.add(2, ' tbsp olive oil');
i.add(1, ' pinch salt');

m = new method('');
m.add('Preheat grill / broiler on high. Combine the Crumb ingredients and mix well.');
m.add('Sprinkle both sides of fish with salt and pepper, then spread the mustard on the top of each fillet. <note-ref>Top only.</note-ref>');
m.add('Press the mustard smeared side of the fish into the crumb mixture. Press down firmly to make it stick. Then spray with oil. <note-ref>For extra golden crumb!</note-ref>');
m.add('Drizzle &frac12; tbsp oil in a skillet and preheat over stove on high. Once skillet is hot, place the fillets in the hot pan then place under the grill / broiler <note-ref>(about 15cm from the heat source)</note-ref> for 5-6 minutes until the crumb is golden and the fish is cooked, rotating as required. <note-ref>Fish should flake in centre once cooked.</note-ref>');
m.add('<strong>Oven option: Bake at 220&deg;C for 10-12 minutes, then finish under the grill/broiler on high to make the crumb golden.');
m.add('Serve immediately with lemon wedges!');

n = new notes();
n.add('The fillets I used were about 2cm thick and they took about 6 minutes to cook.');
n.add('Side suggestion:');
	n.sub('' + lnk('Creamy Mashed Cauliflower','Creamy Mashed Cauliflower') + ' (low carb, super tasty alternative to mashed potato!). ');
	n.sub('This ' + lnk('Garlic White Bean Mash in a Flash','Garlic White Bean Mash In A Flash') + ' is also a handy quick side. ');
	n.sub('For a quick meal, toast up some bread, grab a handful of leafy greens, drizzle with oil and lemon juice, pinch of salt and pepper - and voila!');

n = new nutrition();
n.serve = '149g';
n.energy = '263cal';
n.protein.v = '32.5g';
n.fat.v = '9.1g';
n.sfat.v = '3g';
n.chol.v = '136mg';
n.carbs.v = '11.7g';
n.fibre.v = '0.5g';
n.Fe.v = '1.6mg';
n.Na.v = '263mg';
n.K.v = '414mg';
n.Ca.v = '190mg';
n.vitA.v = '250IU';
n.vitC.v = '6.6mg';
n.show();



