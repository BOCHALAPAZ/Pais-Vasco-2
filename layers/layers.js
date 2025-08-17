var wms_layers = [];


        var lyr_WazeWorld_0 = new ol.layer.Tile({
            'title': 'Waze (World)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });
var format_recorrido_pais_vasco_wgs84_1 = new ol.format.GeoJSON();
var features_recorrido_pais_vasco_wgs84_1 = format_recorrido_pais_vasco_wgs84_1.readFeatures(json_recorrido_pais_vasco_wgs84_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_recorrido_pais_vasco_wgs84_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_recorrido_pais_vasco_wgs84_1.addFeatures(features_recorrido_pais_vasco_wgs84_1);
var lyr_recorrido_pais_vasco_wgs84_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_recorrido_pais_vasco_wgs84_1, 
                style: style_recorrido_pais_vasco_wgs84_1,
                popuplayertitle: 'recorrido_pais_vasco_wgs84',
                interactive: true,
    title: 'recorrido_pais_vasco_wgs84<br />\
    <img src="styles/legend/recorrido_pais_vasco_wgs84_1_0.png" /> Bilbao<br />\
    <img src="styles/legend/recorrido_pais_vasco_wgs84_1_1.png" /> Beasain,Bermeo,Castillo de Butrón (Gatika),Complejo minero de Aizpea (Zerain),Ea,Embalse de Lareo,Getaria,Hayedo de Otzarreta (Gorbea),Hondarribia,Idiazabal,Labetxu (Jaizkibel),Laguardia (Rioja Alavesa),Lekeitio,Molino de Aorregi,Mundaka,Mutriku,Ordizia,Pozubaltz (Orozko),San Juan de Gaztelugatxe,San Sebastián,Santuario de Arantzazu,Santuario de Loiola (Azpeitia),Valle Salado de Añana,Vía Verde de Arrazola (Atxondo),Zumaia<br />\
    <img src="styles/legend/recorrido_pais_vasco_wgs84_1_2.png" /> <br />' });

lyr_WazeWorld_0.setVisible(true);lyr_recorrido_pais_vasco_wgs84_1.setVisible(true);
var layersList = [lyr_WazeWorld_0,lyr_recorrido_pais_vasco_wgs84_1];
lyr_recorrido_pais_vasco_wgs84_1.set('fieldAliases', {'orden': 'orden', 'nombre': 'nombre', 'lon': 'lon', 'lat': 'lat', 'crs': 'crs', });
lyr_recorrido_pais_vasco_wgs84_1.set('fieldImages', {'orden': 'Range', 'nombre': 'TextEdit', 'lon': 'TextEdit', 'lat': 'TextEdit', 'crs': 'TextEdit', });
lyr_recorrido_pais_vasco_wgs84_1.set('fieldLabels', {'orden': 'no label', 'nombre': 'inline label - always visible', 'lon': 'no label', 'lat': 'no label', 'crs': 'no label', });
lyr_recorrido_pais_vasco_wgs84_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});