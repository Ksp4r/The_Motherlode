const recipeData = {"title":"No Bake Cherry Cheesecake Parfaits","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Cherry","Vanilla"],"keyword":["No Cooker","Set & Forget","Simple"]}

//Version 2.3.1






h = new header(`No Bake Cherry Cheesecake Parfaits`,`Dessert`);
	h.add('No Bake Cherry Cheesecake Parfaits are a cheesecake dessert with a graham cracker crust and cherry pie topping, all served in a cup!');

i = new info('Prep Time', '10 min');

i = new info('Chill Time','3 hrs');

i = new serving('Yield', 8, 'Parfaits');

i = new info('Derivative','Amanda Rettke');

i = new ingredient('Crust:');
	i.add(168, 'g honey graham crackers','finely crushed');
	i.add(1, ' tbsp sugar');
	i.add(113, 'g unsalted butter','melted');

i = new ingredient('Cheesecake Filling:');
	i.add(450, 'g cream cheese','room temperature');
	i.add(150, 'g sugar');
	i.add(1, ' tbsp lemon juice');
	i.add(1, ' tsp vanilla extract');
	i.add(0.125, ' tsp cooking salt');
	i.add(357, 'g thickened cream','room temperature');
	i.add(340, 'g cherry pie filling');

m = new method('Prepare the Crust:');
	m.add('In a medium bowl, mix together the crumb and sugar. Pour in the melted butter and mix with a fork until fully incorporated.');
	m.add('Evenly divide the crust mixture evenly between the parfait cups. <note-ref>~&frac14; cup each.</note-ref> Using a spoon or by hand, press the mixture firmly into the base of each cup. Place in the fridge and allow to chill while preparing the filling.');

m = new method('Fill & Set:');
	m.add('In the bowl of a stand mixer, fitted with the paddle attachment, add the cream cheese, sugar, lemon juice, vanilla and salt. Beat on medium until soft and smooth, scraping the sides of the bowl as needed.');
	m.add('Switch to the whisk attachment and pour in the thickened cream. Whisk on low to combine, then increase the speed to high and continue to whisk for 3 minutes until soft peaks are formed.');
	m.add('Remove the crusts from the fridge and top each with a layer of filing. <note-ref>~&frac12; cup each.</note-ref> Return to the fridge and allow to set for 3 hours. <note-ref>You may top the parfaits before refrigerating, however it may bleed into the filling.</note-ref>');
	
m = new method('Top & Serve:');
	m.add('Top each parfait with cherry pie filling and serve. <note-ref>~&frac14; cup each.</note-ref>');

n = new nutrition();
	n.energy.cals = 541;
n.show();


