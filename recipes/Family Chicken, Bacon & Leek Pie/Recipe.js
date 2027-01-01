const recipeData = {"title":"Family Chicken, Bacon & Leek Pie","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Family Chicken, Bacon & Leek Pie`,`Main`,`The perfect centrepiece for your dinner table, this pie tastes as good as it looks.`);

i = new info('Prep Time', '30 min');

 i = new info('Cook Time', '50 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'Michelle Southan');

i = new ingredient('');
i.add(1, ' tbsp olive oil');
i.add(850, 'g chicken breast<note-ref>, 4cm pieces');
i.add(250, 'g bacon rashers<note-ref>, rind removed, coarsely chopped');
i.add(1, ' leek<note-ref>, ends trimmed, 1cm thick slices');
i.add(2, ' cloves garlic<note-ref>, crushed');
i.add(50, 'g plain flour');
i.add(500, 'ml salt reduced chicken stock');
i.add(4, ' large sprigs fresh thyme');
i.add(2, ' tbsp fresh continental parsley<note-ref>, chopped');
i.add(1, ' x 375g block puff pastry<note-ref>, thawed');
i.add(1, ' egg<note-ref>, lightly whisked');

m = new method('');
m.add('Heat the oil in a large frying pan over medium-high heat. Add half the chicken and cook, turning occasionally, for 2-3 minutes or until browned. Transfer to a plate. Repeat with remaining oil and chicken, reheating pan between batches.');
m.add('Add the bacon, leek and garlic to the pan and cook, stirring, for 5 minutes or until the leek softens and the bacon is slightly golden. Add the flour and cook, stirring, for 30 seconds. Remove from heat. Gradually stir in the stock until well combined. Add the chicken and thyme to the pan. Cook over medium heat, stirring occasionally, for 8 minutes or until the mixture thickens and comes to the boil. Taste and season with pepper. Set aside for 1 hour to cool slightly. Stir in the parsley. Transfer to a bowl and cover with plastic wrap. Place in the fridge for 2 hours to cool completely.');
m.add('Preheat oven to 220&deg;C. Roll out the pastry until 2cm wider than the top of a round 23cm <note-ref>(base measurement)</note-ref> pie dish. Place the pie dish, top-side down, on the pastry, and use it as a guide to cut a 1cm-wide strip from the edge of the pastry. Reserve the pastry strip.');
m.add('Spoon the chicken mixture into the pie dish. Place a pie funnel in the centre of the dish. Brush the edge of the dish with a little egg. Use the pastry strip to line the edge of the dish. Brush with a little of the remaining egg. Cut a cross into the centre of the pastry disc for the pie funnel.');
m.add('Place the pastry disc on top of the dish. Press the edges to seal. Use a knife to create ridges around the edge of the pastry at 1cm intervals. Brush the top of the pastry with remaining egg. Bake for 25-30 minutes or until puffed and golden.');

n = new notes();
n.label('Freezing tip:');
n.add('At the end of step 5, set aside to cool slightly. Cover the pie dish with 2 layers of plastic wrap and 1 layer of foil. Label, date and freeze for up to 3 months. Thaw overnight in the fridge. To reheat, preheat oven to 180&deg;C. Place the pie on a baking tray and cover loosely with foil. Bake until heated through.');

n.add('Follow these top tips to make crisp and golden pies every time:');

n.add();
n.sub('Don’t allow bought frozen pastry to thaw completely - when it’s just thawed, work quickly or you may stretch the pastry. This makes the pastry too thin and prevents it from puffing up into even layers. ');
n.sub('Cool the pie filling before placing it in a pastry case or pie dish before baking. If the filling is warm or hot, it will begin to heat the pastry, making it soggy and greasy.');
n.sub('Preheat the oven to the right temperature before you begin baking. To rise properly without going soggy, the pastry needs instant heat. ');
n.sub('Cut a cross in the centre of the pie to allow steam to escape. If you don’t, the steam will become trapped and make the filling too moist, which prevents the pastry from becoming crisp. For larger pies use a pie funnel to help the steam escape easily. If you don’t have one, cut a larger cross (about 4cm wide). ');
n.sub('Insert a metal skewer or the tip of a knife into the centre of the pie to test that it’s cooked through. If the tip of the skewer is cold to touch, your pie needs to cook for a little longer.');



