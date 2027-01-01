const recipeData = {"title":"Easy Christmas Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Easy Christmas Cookies`,`Dessert`,`Everyone loves cookies at Christmas. Great for gifts or to leave out for Santa with a glass of milk on Christmas Eve. These cookies a packed with flavour and can be decorated anyway you like.`);

i = new info('Prep Time', '50 min');

 i = new info('Cook Time', '15 min');

 i = new serving('Yield', 20, 'Cookies');

 i = new info('Derivative', 'Woolworths Fresh Ideas');

i = new ingredient('');
i.add(1, ' tsp ground ginger');
i.add(1, ' tsp mixed spice');
i.add(1, ' tsp ground cinnamon');
i.add(125, 'g butter<note-ref>, softened');
i.add(0.5, ' cup caster sugar');
i.add(1, ' egg');
i.add(0.25, ' cup golden syrup');
i.add(2.5, ' cups plain flour');
i.add(0.5, ' tsp bicarb soda');
i.add(1.5, ' tsp cream of tartar');
i.add(1, ' cup icing<note-ref>, to decorate');
i.add(120, 'g christmas sprinkles<note-ref>, to decorate');

m = new method('');
m.add('Beat butter, caster sugar and egg with electric mixer until pale and thickened. Stir in golden syrup, and then sift all remaining dry ingredients into the mixture. Mix to combine.');
m.add('Knead dough on lightly floured surface until smooth. Wrap in cling wrap and refrigerate for 30 minutes.');
m.add('Preheat oven to 150&deg;C. Roll out dough to 5mm thick on baking paper. Cut out your favourite Christmas shapes. Bake for 15 minutes and then cool on trays.');



