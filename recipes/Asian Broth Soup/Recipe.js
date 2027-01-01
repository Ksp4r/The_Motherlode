const recipeData = {"title":"Asian Broth Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Keto"],"hero":["Chicken Breast"],"keyword":[]}

//Version 2.3.1






h = new header(`Asian Broth Soup`,`Main`);
	h.add('You can add just about anything to this, it is simply fabulous! You can’t help but feel light & healthy after eating it. It’s great for entertaining as the prep is done earlier, it’s a case of just throwing it all together at the last minute.');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Deborah Murtagh');

i = new ingredient('Stock Base:');
	i.add(1000, 'ml homemade stock');
	i.add(0.25, ' - &frac12 cup fish sauce');
	i.add(7, 'cm piece wakame or kombu seaweed');
	i.add(0.5, ' cup Kikkoman soy sauce','naturally brewed, msg free');
	i.add(2, ' slices fresh chillies','to taste');
	i.add(5, ' cloves garlic','sliced');
	i.add(1, ' small cube ginger','grated & juiced, discard pulp');
	i.add(2, ' chicken breast','skinless, &frac12;cm strips');
	i.add(1/3, ' cup rice wine or mirin','msg & preservative free');
	i.add(2, ' carrots<note-ref>sliced on angle');

i = new ingredient('Soup:');
	i.add(1, ' red capsicum','sliced');
	i.add(1, ' yellow capsicum','sliced');
	i.add(1, ' cup button mushrooms');
	i.add(2, ' courgettes','sliced');
	i.add('small broccoli heads');
	i.add(2, ' limes','juiced');
	i.add('Any other preferred vegetables');

i = new ingredient('To Serve:');
	i.add('Sprouted mung beans','sliced');
	i.add('Black sesame seeds');
	i.add('Chilli powder');
	i.add(0.5, ' lime');

m = new method('Stock Base:');
	m.add('Add the stock base ingredients to a large pot, Bring to a boil & simmer for a few minutes until the chicken is lightly cooked through.');
	m.add('Remove the seaweed, add the Soup ingredients and stir about.');
	m.add('Once veggies are just tender but crisp, serve topped with sprouted mung beans, black sesame seeds, chilli powder and lime.');

n = new notes();
	n.add('For a different flavour, try adding a pinch of saffron flakes and chopped bacon, and use smoked garlic instead of plain garlic.');


