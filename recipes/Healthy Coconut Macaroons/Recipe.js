const recipeData = {"title":"Healthy Coconut Macaroons","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Healthy Coconut Macaroons`,`Dessert`,`These healthy coconut macaroons are perfect for when you’re craving something sweet, but want to stick with your healthy eating goals! Paleo-friendly, gluten-free, vegan and sweetened only with pure maple syrup.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '22 min');

i = new serving('Yield', 15, 'Macaroons');
 
i = new info('Derivative', 'Brittany Mullins');

i = new ingredient('');
i.add(1, ' cup unsweetened fine shredded coconut<note-ref>, note 1');
i.add(0.5, ' cup almond flour');
i.add(0.25, ' cup pure maple syrup');
i.add(3, ' tbsp coconut oil<note-ref>, melted, measured liquid');
i.add(0.5, ' tsp vanilla');
i.add(0.125, ' tsp sea salt');
i.add(4, ' tbsp dairy-free chocolate chips');
i.add('Coconut oil<note-ref>, extra, if needed');

m = new method('');
m.add('Preheat oven to 150&deg;C. Stir together unsweetened shredded coconut, almond flour, maple syrup, coconut oil, vanilla and sea salt in a medium sized bowl.');
m.add('Use a rounded Tablespoon or small cooke scoop to scoop batter onto a cookie sheet lined with baking paper.');
m.add('Bake for 20-22 minutes. Remove from oven and let cool. They will firm up as they cool so wait about 15 minutes or so before serving or dipping in chocolate.');
m.add('If adding melted chocolate, add chips to a microwave safe bowl and heat for about 30 seconds and stir. If chips aren’t melted, heat for another 10 seconds or so. If the chocolate seems too thick after melting you can add a teaspoon of melted coconut oil to thin it out.');
m.add('Dip each macaroon into the melted chocolate and/or drizzle chocolate over each macaroon.');
m.add('Place macaroons in the fridge/freezer for 5-10 minutes to allow the chocolate to harden. Store any leftover macaroons in the fridge or freezer. If you do store them in the freezer, let them sit out at least 10 minutes before eating. They’re really hard straight from the freezer.');

n = new notes();
n.add('Be sure to use fine shredded/desiccated coconut. With this type of coconut, the shreds are really tiny and the coconut is more dry. If you use regular shredded coconut (the long strands) the macaroons won’t hold together as well and will spread way too much!');

n = new nutrition();
n.serve = '1 macaroon';
n.energy = '98kcal';
n.protein.v = '1g';
n.fat.v = '8g';
n.sfat.v = '6g';
n.carbs.v = '6g';
n.sugar.v = '4g';
n.fibre.v = '1g';
n.Na.v = '19mg';
n.show();



