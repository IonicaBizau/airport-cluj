#!/usr/bin/env node
"use strict";

const Tilda = require("tilda")
    , Table = require("cli-table")
    , airportCluj = require("..")
    ;

new Tilda(`${__dirname}/../package.json`, {
    options: [
        {
            name: "type"
          , opts: ["t", "type"]
          , desc: "The type of the flight: arrivals | departures"
        }
    ],
    examples: [
        "airport-cluj --type arrivals",
        "airport-cluj --type departures"
    ]
}).main(async action => {
    if ([ "arrivals", "departures" ].indexOf(action.options.type.value) === -1) {
        console.log("Invalid type. Please use one of the following: arrivals, departures.");
        return;
    }

    const type = action.options.type.value
        , flights = await airportCluj[type]()
        , columns = type === "arrivals"
            ? ["flight", "origin", "time", "status"]
            : ["flight", "destination", "time", "status", "gate"]
        , table = new Table({
            head: columns.map(c => c.charAt(0).toUpperCase() + c.slice(1))
          })
        ;

    flights.forEach(flight => {
        table.push(columns.map(c => flight[c] || ""))
    })

    console.log(table.toString())
});
