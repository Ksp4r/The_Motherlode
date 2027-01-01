const recipeData = {"title":"Rum Chata","version":"2.3.1","type":"Drink","meal":["Drink","Alcoholic"],"style":[],"diet":["Vegetarian","Gluten Free"],"hero":["Rum","Cinnamon","Nutmeg"],"keyword":["Fast","Simple","No Cooker"]}

//Version 2.3.1






new header(`Rum Chata`,`Alcohol`,`Copycat Rum Chata is a cream-based liqueur made with thickened cream, milk, dark rum, simple syrup, cinnamon, and nutmeg.`);

i = new info('Prep Time', '5 min');

i = new serving('Yield', 5, 'Cups');

i = new info('Derivative', 'Amanda Rettke');

i = new ingredient('');
i.add(2, ' cups thickened cream');
i.add(1, ' cup milk');
i.add(1, ' cup ' + lnk('Simple Syrup','Simple Syrup'));
i.add(1, ' tsp cinnamon');
i.add(0.125, ' tsp nutmeg');
i.add(1, ' cup dark rum');

m = new method('');
m.add('In a large pitcher, add the heavy cream, milk, simple syrup, cinnamon, nutmeg, and rum. Stir until combined. <note-ref>I used a milk frother to get the spices really evenly distributed, you can also use a blender.</note-ref>');
m.add('Serve over ice, or in your favorite cocktail.');

n = new notes();
n.add('This copycat Rum Chata does need to be stored in the refrigerator. We stored it for up to a week, and it was still okay, but the cream did separate from the mixture a bit. So I would recommend using it within a few days. ');


