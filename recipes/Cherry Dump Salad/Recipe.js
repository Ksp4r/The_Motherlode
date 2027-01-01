const recipeData = {"title":"Cherry Dump Salad","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Cherry Dump Salad`,`Dessert`,`A side dish for your next potluck or BBQ. Seriously, take your 4 ingredients, dump them in a bowl, and allow to set. Easy peasy Cherry Dump Salad.`);

i = new info('Prep Time', '5 min');

i = new info('Chill Time:');
i.add(2, ' hrs');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative', 'Shugary Sweets');

i = new ingredient('');
i.add(595, 'g cherry pie filling');
i.add(425, 'g pineapple<note-ref>, crushed, with juice</note-ref>');
i.add(395, 'g sweetened condensed milk');
i.add(340, 'g whipped cream');

m = new method('');
m.add('Dump all ingredients into a large bowl.');
m.add('Combine with a wooden spoon until ingredients are evenly blended.');
m.add('Cover and refrigerate for at least 2 hours. Serve and enjoy.');

n = new notes();
n.add('You can make this dump salad with other pie fillings like blueberry or strawberry too.');
n.add('Add a cup of chopped pecans or mini marshmallows to your dump salad to change up the flavors!');
n.add('I like to assemble the cherry dump salad the night before. By the next morning it’s set, chilled and ready to eat.');
n.add('You can store the prepared salad covered in the fridge for several days. Keep it nice and cold until serving.');

n = new nutrition();
n.energy = '132cal';
n.protein.v = '1g';
n.fat.v = '9g';
n.sfat.v = '7g';
n.chol.v = '1mg';
n.carbs.v = '14g';
n.sugar.v = '11g';
n.Na.v = '32mg';
n.show();



