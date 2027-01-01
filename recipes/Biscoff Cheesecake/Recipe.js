const recipeData = {"title":"Biscoff Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





base = 12;

h = new header(`Biscoff Cheesecake`,`Dessert`,`This Biscoff cheesecake is rich and creamy and needs just 6 ingredients to make! No baking required, it’s a simple yet elegant dessert that is easily made vegan and dairy free.`);

i = new info('Prep Time', '1 min');

i = new info('Cook Time', '10 min');
	i.add('...yeah on Jupiter');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative', 'Arman Liew');

i = new ingredient('For the Crust:');
	i.add(250, 'g Biscoff cookies<note-ref>, crushed</note-ref>');
	i.add(6, ' tbsp butter');
i = new ingredient('For the Frosting:');
	i.add(0.5, ' cup Biscoff spread<note-ref>, melted</note-ref>');
	i.add(0.25, ' cup Biscoff cookies<note-ref>, crushed</note-ref>');
i = new ingredient('For the Filling:');
	i.add(2.5, ' cups cream cheese<note-ref>, softened</note-ref>');
	i.add(0.25, ' cup superfine sugar');
	i.add(1, ' cup Biscoff spread<note-ref>, smooth</note-ref>');
	i.add(1.25, ' cups heavy cream');


m = new method('');
	m.add('Line a 20cm springform cake pan and set aside. In a mixing, combine the crushed Biscoff cookies with melted vegan butter and mix until combined. Transfer into the lined springform pan and refrigerate.');
	m.add('In a large mixing bowl, add the softened cream cheese with the superfine sugar and beat until smooth and fluffy. Add in the Biscoff spread and beat until combined. Add the double cream and continue to beat until it stabilizes and thickens.');
	m.add('Transfer the filling onto the crust and refrigerate overnight.');
	m.add('Once firm, melt your Biscoff spread and pour over the top of the cheesecake. Sprinkle the edges with extra crushed cookies and refrigerate for a further 30 minutes, to firm up.');

n = new notes();
	n.add('Biscoff cheesecake should always be stored in the refrigerator, covered. It will keep well for up to 2 weeks.');
	n.add('Place the cheesecake in a shallow container and store it in the freezer for up to 6 months.');

n = new nutrition();
	n.energy.cal = 212k;
	n.protein.g = 4;
	n.fat.g = 20;
	n.carbs.g = 26;
	n.Fe.mg = 1;
	n.Na.mg = 197;
	n.K.mg = 67;
	n.Ca.mg = 46;
	n.vitA.IU = 902;
n.show();
	


