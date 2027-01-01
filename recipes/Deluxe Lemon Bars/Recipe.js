const recipeData = {"title":"Deluxe Lemon Bars","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Deluxe Lemon Bars`,`Dessert`,`This classic recipe for lemon bars has just 7 ingredients and is SO EASY TO MAKE! A delicious buttery shortbread crust is topped with a fantastic lemony, sweet and tangy filling then dusted with powdered sugar after baking. This pretty dessert can be made year round - perfect for parties, holidays or just because. `);
  
i = new serving('Yield', 35, 'Bars');

i = new info('Derivative', 'Mary Neumann');

{let i = new ingredient('Shortbread Crust:');
	i.add(2, ' cups plain flour');
	i.add(0.5, ' cup icing sugar');
	i.add(1, ' cup butter<note-ref>, room temperature');
	i.add('Extra icing sugar<note-ref>, for dusting');
i = new ingredient('Lemon Filling:');
	i.add(4, ' eggs<note-ref>, beaten');
	i.add(1/3, ' cup lemon juice');
	i.add(1.5, ' cups sugar');
	i.add(0.25, ' cup plain flour');
	i.add(0.5, ' tsp baking powder');
}

m = new method('Shortbread csrust:');
m.add('Preheat oven to 175&deg;C. In a large bowl add flour, powdered sugar and butter, using a fork for mixing.<note-ref> Dough will be crumbly / coarse.');
m.add('Press dough into an ungreased 22.5 x 32.5cm glass baking pan. Bake on middle rack of the oven for 20 minutes. Remove and cool.<note-ref> To press shortbread dough in pan, lightly flour hands.');

m = new method('Lemon Filling:');
m.add('While the crust is cooling, by hand in a medium size bowl, whisk together eggs, lemon juice, white sugar, flour and baking powder until blended well. Pour lemon filling over the baked shortbread crust, place in oven on middle rack and bake for an additional 25 minutes.');
m.add('Remove, dust with icing sugar while still hot. Allow to cool, then cut into even squares. Store in an airtight container in the refrigerator for up to seven days.<note-ref> You can dust with more powdered sugar if areas “melt away” during storage for a pretty presentation when serving.');



