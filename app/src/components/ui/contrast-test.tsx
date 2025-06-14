import React from "react";
import { Button } from "./button";
import { Input } from "./input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Badge } from "./badge";
import { useTheme } from "../../contexts/ThemeContext";

/**
 * ContrastTest Component
 *
 * This component helps test and verify color contrast in both light and dark modes.
 * It displays various UI elements to ensure proper readability and accessibility.
 */
export function ContrastTest() {
  const { theme, actualTheme } = useTheme();

  return (
    <div className="p-6 space-y-6" data-oid="pqhken5">
      <div className="mb-6" data-oid=":1.i:0m">
        <h1
          className="text-2xl font-bold text-foreground mb-2"
          data-oid="zk_etgg"
        >
          Dark Mode Contrast Test
        </h1>
        <p className="text-muted-foreground" data-oid="w9-yomz">
          Current theme:{" "}
          <Badge variant="outline" data-oid="s8pnpuo">
            {theme}
          </Badge>{" "}
          (Actual:{" "}
          <Badge variant="secondary" data-oid="s7cmaa.">
            {actualTheme}
          </Badge>
          )
        </p>
      </div>

      {/* Text Contrast Examples */}
      <Card data-oid="r4-0tx3">
        <CardHeader data-oid="iq6aodk">
          <CardTitle data-oid="959jtqm">Text Contrast Examples</CardTitle>
          <CardDescription data-oid="wetg:yw">
            Testing various text colors and backgrounds for readability
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4" data-oid="izi4w9r">
          <div className="space-y-2" data-oid="jo.n4go">
            <p className="text-foreground" data-oid="qn84gxt">
              Primary text (foreground)
            </p>
            <p className="text-muted-foreground" data-oid="4huuew5">
              Muted text (muted-foreground)
            </p>
            <p className="text-primary" data-oid="m8od2zb">
              Primary colored text
            </p>
            <p className="text-secondary-foreground" data-oid="71g3va1">
              Secondary text
            </p>
            <p className="text-destructive" data-oid="3bbz0uy">
              Destructive/error text
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Button Variants */}
      <Card data-oid="7jg2cy-">
        <CardHeader data-oid="dw3sxkn">
          <CardTitle data-oid="jvzermr">Button Variants</CardTitle>
          <CardDescription data-oid="w-xih5k">
            Testing button contrast and hover states
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4" data-oid="-9.5276">
          <div className="flex flex-wrap gap-2" data-oid="tx_gr4x">
            <Button variant="default" data-oid="eb203lr">
              Default Button
            </Button>
            <Button variant="secondary" data-oid="bmyqi5b">
              Secondary Button
            </Button>
            <Button variant="outline" data-oid="y8upg05">
              Outline Button
            </Button>
            <Button variant="ghost" data-oid="wv2irwx">
              Ghost Button
            </Button>
            <Button variant="destructive" data-oid="pfg:pmo">
              Destructive Button
            </Button>
            <Button variant="link" data-oid="nux91bh">
              Link Button
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Form Elements */}
      <Card data-oid="jfm7ipj">
        <CardHeader data-oid="10qzx8n">
          <CardTitle data-oid="ke2x0:_">Form Elements</CardTitle>
          <CardDescription data-oid="mfpc-va">
            Testing input fields and form controls
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4" data-oid="m7-i8:1">
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            data-oid="u0uee:-"
          >
            <Input placeholder="Regular input field" data-oid="f7xg7ut" />
            <Input placeholder="Disabled input" disabled data-oid="5n17l-y" />
            <Input type="email" placeholder="Email input" data-oid="686r1ex" />
            <Input
              type="password"
              placeholder="Password input"
              data-oid="jxelx4."
            />
          </div>
        </CardContent>
      </Card>

      {/* Badge Variants */}
      <Card data-oid="1:8iv86">
        <CardHeader data-oid=":70l-y.">
          <CardTitle data-oid="57jqrz3">Badge Variants</CardTitle>
          <CardDescription data-oid="opemy8b">
            Testing badge contrast and visibility
          </CardDescription>
        </CardHeader>
        <CardContent data-oid="4czp1f4">
          <div className="flex flex-wrap gap-2" data-oid="y.a1ut9">
            <Badge variant="default" data-oid="8ms-md5">
              Default Badge
            </Badge>
            <Badge variant="secondary" data-oid="avhotee">
              Secondary Badge
            </Badge>
            <Badge variant="outline" data-oid="z9i4_gc">
              Outline Badge
            </Badge>
            <Badge variant="destructive" data-oid="w63ti0f">
              Destructive Badge
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Background Variations */}
      <Card data-oid="t1y:s_c">
        <CardHeader data-oid="e3_3z-l">
          <CardTitle data-oid="xckwfhd">Background Variations</CardTitle>
          <CardDescription data-oid="ihsqlym">
            Testing different background colors and text combinations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4" data-oid="o8:n10k">
          <div className="bg-muted p-4 rounded-lg" data-oid="9gq-_qw">
            <p className="text-muted-foreground" data-oid="de8mu8a">
              Text on muted background
            </p>
          </div>
          <div className="bg-accent p-4 rounded-lg" data-oid="3coxzdj">
            <p className="text-accent-foreground" data-oid="x8v.-rx">
              Text on accent background
            </p>
          </div>
          <div className="bg-primary p-4 rounded-lg" data-oid="u67z5w.">
            <p className="text-primary-foreground" data-oid="b1v6u2-">
              Text on primary background
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Notes */}
      <Card className="border-primary/20" data-oid="4rk7lrx">
        <CardHeader data-oid="1k5hu1h">
          <CardTitle className="text-primary" data-oid=".h.h2_j">
            Accessibility Notes
          </CardTitle>
          <CardDescription data-oid="5nc8yts">
            WCAG 2.1 AA compliance requires a contrast ratio of at least 4.5:1
            for normal text
          </CardDescription>
        </CardHeader>
        <CardContent data-oid="jv:f01-">
          <ul
            className="list-disc list-inside space-y-1 text-sm text-muted-foreground"
            data-oid="hn237g1"
          >
            <li data-oid="csb0j.j">
              All text should be easily readable against its background
            </li>
            <li data-oid=".kf4zep">
              Interactive elements should have clear focus states
            </li>
            <li data-oid="8966zrx">
              Color should not be the only way to convey information
            </li>
            <li data-oid="_xt6xfx">
              Disabled elements should be clearly distinguishable
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
