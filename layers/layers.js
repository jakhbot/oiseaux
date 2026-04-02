var wms_layers = [];

var lyr_lycee_2022_georef_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'lycee_2022_georef<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/lycee_2022_georef_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [541793.240792, 5450755.857027, 544052.580204, 5452549.290022]
        })
    });
var format_exemple_trace_1 = new ol.format.GeoJSON();
var features_exemple_trace_1 = format_exemple_trace_1.readFeatures(json_exemple_trace_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_exemple_trace_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_exemple_trace_1.addFeatures(features_exemple_trace_1);
var lyr_exemple_trace_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_exemple_trace_1, 
                style: style_exemple_trace_1,
                popuplayertitle: 'exemple_trace',
                interactive: true,
                title: '<img src="styles/legend/exemple_trace_1.png" /> exemple_trace'
            });
var format_points_ecoute_tracksgpx_2 = new ol.format.GeoJSON();
var features_points_ecoute_tracksgpx_2 = format_points_ecoute_tracksgpx_2.readFeatures(json_points_ecoute_tracksgpx_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_ecoute_tracksgpx_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_ecoute_tracksgpx_2.addFeatures(features_points_ecoute_tracksgpx_2);
var lyr_points_ecoute_tracksgpx_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_ecoute_tracksgpx_2, 
                style: style_points_ecoute_tracksgpx_2,
                popuplayertitle: 'points_ecoute_tracks.gpx',
                interactive: true,
                title: '<img src="styles/legend/points_ecoute_tracksgpx_2.png" /> points_ecoute_tracks.gpx'
            });
var format_oiseaux_observ_3 = new ol.format.GeoJSON();
var features_oiseaux_observ_3 = format_oiseaux_observ_3.readFeatures(json_oiseaux_observ_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_oiseaux_observ_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_oiseaux_observ_3.addFeatures(features_oiseaux_observ_3);
var lyr_oiseaux_observ_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_oiseaux_observ_3, 
                style: style_oiseaux_observ_3,
                popuplayertitle: 'oiseaux_observ',
                interactive: true,
                title: '<img src="styles/legend/oiseaux_observ_3.png" /> oiseaux_observ'
            });
var format_points_ecoute_routes_4 = new ol.format.GeoJSON();
var features_points_ecoute_routes_4 = format_points_ecoute_routes_4.readFeatures(json_points_ecoute_routes_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_ecoute_routes_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_ecoute_routes_4.addFeatures(features_points_ecoute_routes_4);
var lyr_points_ecoute_routes_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_ecoute_routes_4, 
                style: style_points_ecoute_routes_4,
                popuplayertitle: 'points_ecoute_routes',
                interactive: true,
                title: '<img src="styles/legend/points_ecoute_routes_4.png" /> points_ecoute_routes'
            });
var format_points_ecoute_waypoint_5 = new ol.format.GeoJSON();
var features_points_ecoute_waypoint_5 = format_points_ecoute_waypoint_5.readFeatures(json_points_ecoute_waypoint_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_ecoute_waypoint_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_ecoute_waypoint_5.addFeatures(features_points_ecoute_waypoint_5);
var lyr_points_ecoute_waypoint_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_ecoute_waypoint_5, 
                style: style_points_ecoute_waypoint_5,
                popuplayertitle: 'points_ecoute_waypoint',
                interactive: true,
                title: '<img src="styles/legend/points_ecoute_waypoint_5.png" /> points_ecoute_waypoint'
            });

lyr_lycee_2022_georef_0.setVisible(true);lyr_exemple_trace_1.setVisible(true);lyr_points_ecoute_tracksgpx_2.setVisible(true);lyr_oiseaux_observ_3.setVisible(true);lyr_points_ecoute_routes_4.setVisible(true);lyr_points_ecoute_waypoint_5.setVisible(true);
var layersList = [lyr_lycee_2022_georef_0,lyr_exemple_trace_1,lyr_points_ecoute_tracksgpx_2,lyr_oiseaux_observ_3,lyr_points_ecoute_routes_4,lyr_points_ecoute_waypoint_5];
lyr_exemple_trace_1.set('fieldAliases', {'name': 'name', 'symbol': 'symbol', 'number': 'number', 'comment': 'comment', 'descriptio': 'descriptio', 'source': 'source', 'url': 'url', 'url name': 'url name', 'time': 'time', });
lyr_points_ecoute_tracksgpx_2.set('fieldAliases', {'name': 'name', 'symbol': 'symbol', 'number': 'number', 'comment': 'comment', 'descriptio': 'descriptio', 'source': 'source', 'url': 'url', 'url name': 'url name', 'time': 'time', });
lyr_oiseaux_observ_3.set('fieldAliases', {'nom_oiseau': 'nom_oiseau', 'nombre': 'nombre', 'type_obs': 'type_obs', });
lyr_points_ecoute_routes_4.set('fieldAliases', {'name': 'name', 'symbol': 'symbol', 'number': 'number', 'comment': 'comment', 'descriptio': 'descriptio', 'source': 'source', 'url': 'url', 'url name': 'url name', 'time': 'time', });
lyr_points_ecoute_waypoint_5.set('fieldAliases', {'name': 'name', 'elevation': 'elevation', 'comment': 'comment', 'descriptio': 'descriptio', 'source': 'source', 'url': 'url', 'url name': 'url name', 'time': 'time', });
lyr_exemple_trace_1.set('fieldImages', {'name': 'TextEdit', 'symbol': 'TextEdit', 'number': 'TextEdit', 'comment': 'TextEdit', 'descriptio': 'TextEdit', 'source': 'TextEdit', 'url': 'TextEdit', 'url name': 'TextEdit', 'time': 'TextEdit', });
lyr_points_ecoute_tracksgpx_2.set('fieldImages', {'name': 'TextEdit', 'symbol': 'TextEdit', 'number': 'TextEdit', 'comment': 'TextEdit', 'descriptio': 'TextEdit', 'source': 'TextEdit', 'url': 'TextEdit', 'url name': 'TextEdit', 'time': 'TextEdit', });
lyr_oiseaux_observ_3.set('fieldImages', {'nom_oiseau': 'TextEdit', 'nombre': 'TextEdit', 'type_obs': 'ValueMap', });
lyr_points_ecoute_routes_4.set('fieldImages', {'name': 'TextEdit', 'symbol': 'TextEdit', 'number': 'TextEdit', 'comment': 'TextEdit', 'descriptio': 'TextEdit', 'source': 'TextEdit', 'url': 'TextEdit', 'url name': 'TextEdit', 'time': 'TextEdit', });
lyr_points_ecoute_waypoint_5.set('fieldImages', {'name': 'TextEdit', 'elevation': 'TextEdit', 'comment': 'TextEdit', 'descriptio': 'TextEdit', 'source': 'TextEdit', 'url': 'TextEdit', 'url name': 'TextEdit', 'time': 'TextEdit', });
lyr_exemple_trace_1.set('fieldLabels', {'name': 'no label', 'symbol': 'no label', 'number': 'no label', 'comment': 'no label', 'descriptio': 'no label', 'source': 'no label', 'url': 'no label', 'url name': 'no label', 'time': 'no label', });
lyr_points_ecoute_tracksgpx_2.set('fieldLabels', {'name': 'no label', 'symbol': 'no label', 'number': 'no label', 'comment': 'no label', 'descriptio': 'no label', 'source': 'no label', 'url': 'no label', 'url name': 'no label', 'time': 'no label', });
lyr_oiseaux_observ_3.set('fieldLabels', {'nom_oiseau': 'inline label - always visible', 'nombre': 'inline label - always visible', 'type_obs': 'inline label - always visible', });
lyr_points_ecoute_routes_4.set('fieldLabels', {'name': 'no label', 'symbol': 'no label', 'number': 'no label', 'comment': 'no label', 'descriptio': 'no label', 'source': 'no label', 'url': 'no label', 'url name': 'no label', 'time': 'no label', });
lyr_points_ecoute_waypoint_5.set('fieldLabels', {'name': 'no label', 'elevation': 'no label', 'comment': 'no label', 'descriptio': 'no label', 'source': 'no label', 'url': 'no label', 'url name': 'no label', 'time': 'no label', });
lyr_points_ecoute_waypoint_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});