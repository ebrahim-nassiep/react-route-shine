
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Globe,
  Users,
  Shield,
  Clock,
  MapPin,
  Building,
  Star,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SplashScreen() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"
      data-oid="nv_54n3"
    >
      {/* Header */}
      <header className="relative z-10 px-6 py-4" data-oid="969kij0">
        <div
          className="container mx-auto flex items-center justify-between"
          data-oid=".zg:dn-"
        >
          <div className="flex items-center space-x-2" data-oid="xadesmv">
            <MapPin
              className="h-8 w-8 text-blue-600 dark:text-blue-400"
              data-oid="ar.7_w_"
            />
            <span
              className="text-xl font-bold text-slate-900 dark:text-white"
              data-oid="h7y3:ws"
            >
              Uhuru Partner Portal
            </span>
          </div>
          <div className="flex items-center space-x-4" data-oid="0suczsf">
            <ThemeToggle
              className="text-slate-700 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              data-oid="lkj66ji"
            />
            <Link to="/signin" data-oid="3muamb1">
              <Button
                variant="ghost"
                className="text-slate-700 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                data-oid="vwl97be"
              >
                Sign In
              </Button>
            </Link>
            <Link to="/signin" data-oid="ri72p3y">
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
                data-oid="bvm7q4-"
              >
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 py-16" data-oid="1cs8j-o">
        <div className="container mx-auto text-center" data-oid="o0u0wn-">
          <div className="max-w-4xl mx-auto" data-oid="m_k:_c3">
            <h1
              className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6"
              data-oid="74tvfs1"
            >
              Welcome to the Uhuru
            </h1>
            <h2
              className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-8"
              data-oid="jssl1cv"
            >
              Partner Portal
            </h2>

            <p
              className="text-xl text-slate-700 dark:text-gray-300 mb-4 max-w-2xl mx-auto"
              data-oid="_r2lb.o"
            >
              Manage your tourism products and bookings with our easy-to-use
              partner platform.
            </p>
            <p
              className="text-lg text-slate-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto"
              data-oid="2qlmck1"
            >
              Connect with travellers and grow your business across Africa.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              data-oid="x063j76"
            >
              <Link to="/signin" data-oid="02iyp-c">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all"
                  data-oid="u5b7l7y"
                >
                  <Building className="mr-2 h-5 w-5" data-oid="246rho3" />
                  Register as Partner
                </Button>
              </Link>
              <Link to="/signin" data-oid="gm.u7sc">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-slate-400 dark:border-slate-300 bg-white/90 dark:bg-slate-800/80 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white hover:border-slate-500 dark:hover:border-slate-200 px-8 py-3 text-lg shadow-md hover:shadow-lg transition-all"
                  data-oid="ec8v7y."
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="container mx-auto mt-20" data-oid="bekj9ox">
          <div className="text-center mb-12" data-oid="c-q-jeq">
            <h3
              className="text-3xl font-bold text-slate-900 dark:text-white mb-4"
              data-oid="620yooh"
            >
              Why Choose Uhuru Africa?
            </h3>
            <p
              className="text-lg text-slate-700 dark:text-gray-300 max-w-3xl mx-auto"
              data-oid="i22.p2l"
            >
              We're more than just a booking platform - we're your trusted
              partner in creating unforgettable African experiences.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            data-oid="5i3rwfo"
          >
            {/* Discover Africa */}
            <Card
              className="bg-white/90 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="pb951lp"
            >
              <CardHeader className="text-center" data-oid="7ux6wx6">
                <div
                  className="mx-auto mb-4 p-3 bg-blue-600/20 rounded-full w-fit border border-blue-200 dark:border-blue-600/30"
                  data-oid="etig_v."
                >
                  <Globe
                    className="h-8 w-8 text-blue-600 dark:text-blue-400"
                    data-oid="b_74h99"
                  />
                </div>
                <CardTitle
                  className="text-slate-900 dark:text-white"
                  data-oid="2vd.ouy"
                >
                  Discover Africa
                </CardTitle>
              </CardHeader>
              <CardContent data-oid="g7.9wc2">
                <CardDescription
                  className="text-slate-700 dark:text-gray-300 text-center"
                  data-oid="5thidke"
                >
                  Explore thousands of destinations across the African continent
                  with our comprehensive travel network.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Partner Network */}
            <Card
              className="bg-white/90 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="ljatb1q"
            >
              <CardHeader className="text-center" data-oid="y:ivvf.">
                <div
                  className="mx-auto mb-4 p-3 bg-green-600/20 rounded-full w-fit border border-green-200 dark:border-green-600/30"
                  data-oid="0u-e6po"
                >
                  <Users
                    className="h-8 w-8 text-green-600 dark:text-green-400"
                    data-oid=":m7jdwe"
                  />
                </div>
                <CardTitle
                  className="text-slate-900 dark:text-white"
                  data-oid="6khqqjg"
                >
                  Partner Network
                </CardTitle>
              </CardHeader>
              <CardContent data-oid="qqy9.vf">
                <CardDescription
                  className="text-slate-700 dark:text-gray-300 text-center"
                  data-oid="9pdmg9z"
                >
                  Connect with our local partners and tour operators across
                  Africa for authentic experiences.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Secure Platform */}
            <Card
              className="bg-white/90 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="0.3.nag"
            >
              <CardHeader className="text-center" data-oid="i4fdbru">
                <div
                  className="mx-auto mb-4 p-3 bg-purple-600/20 rounded-full w-fit border border-purple-200 dark:border-purple-600/30"
                  data-oid="-p9jkj0"
                >
                  <Shield
                    className="h-8 w-8 text-purple-600 dark:text-purple-400"
                    data-oid="l1rtt4c"
                  />
                </div>
                <CardTitle
                  className="text-slate-900 dark:text-white"
                  data-oid="7elc74."
                >
                  Secure Platform
                </CardTitle>
              </CardHeader>
              <CardContent data-oid="gz4tiyc">
                <CardDescription
                  className="text-slate-700 dark:text-gray-300 text-center"
                  data-oid="q_f4216"
                >
                  Book with confidence on our secure platform with comprehensive
                  traveller protection.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Real-time Management */}
            <Card
              className="bg-white/90 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow"
              data-oid="5avvnk:"
            >
              <CardHeader className="text-center" data-oid="i6yd_a5">
                <div
                  className="mx-auto mb-4 p-3 bg-orange-600/20 rounded-full w-fit border border-orange-200 dark:border-orange-600/30"
                  data-oid="1mbz_op"
                >
                  <Clock
                    className="h-8 w-8 text-orange-600 dark:text-orange-400"
                    data-oid="phz4h63"
                  />
                </div>
                <CardTitle
                  className="text-slate-900 dark:text-white"
                  data-oid=":lewe7x"
                >
                  Real-time Management
                </CardTitle>
              </CardHeader>
              <CardContent data-oid="xw.j2a.">
                <CardDescription
                  className="text-slate-700 dark:text-gray-300 text-center"
                  data-oid="xqw2.71"
                >
                  Manage your bookings, products and business operations with
                  real-time updates and analytics.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Section */}
        <div className="container mx-auto mt-20" data-oid="7pmj3ty">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            data-oid="p-j:2iq"
          >
            <div data-oid="w3-6djx">
              <div
                className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2"
                data-oid="fy0eugp"
              >
                500+
              </div>
              <div
                className="text-slate-700 dark:text-gray-300"
                data-oid="y-6kpsa"
              >
                Tour Operators
              </div>
            </div>
            <div data-oid="rbcimkx">
              <div
                className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2"
                data-oid="du0x0q7"
              >
                16
              </div>
              <div
                className="text-slate-700 dark:text-gray-300"
                data-oid="pb5na-o"
              >
                African Countries
              </div>
            </div>
            <div data-oid="qkn7oke">
              <div
                className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2"
                data-oid="rg38eu:"
              >
                10K+
              </div>
              <div
                className="text-slate-700 dark:text-gray-300"
                data-oid="ot52own"
              >
                Happy Travelers
              </div>
            </div>
            <div data-oid="1tr2:.9">
              <div
                className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2"
                data-oid="3z-qww0"
              >
                24/7
              </div>
              <div
                className="text-slate-700 dark:text-gray-300"
                data-oid="q3dcjfi"
              >
                Support
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto mt-20 text-center" data-oid="q.69cgl">
          <Card
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-blue-300 dark:border-blue-500/30 backdrop-blur-sm max-w-2xl mx-auto shadow-xl"
            data-oid="pjz7cgu"
          >
            <CardHeader data-oid="d2km599">
              <CardTitle
                className="text-2xl text-slate-900 dark:text-white"
                data-oid="275.8_9"
              >
                Ready to Get Started?
              </CardTitle>
              <CardDescription
                className="text-slate-700 dark:text-gray-300"
                data-oid="1fhs7u2"
              >
                Join thousands of partners already growing their business with
                Uhuru Africa
              </CardDescription>
            </CardHeader>
            <CardContent data-oid="ef1gvgx">
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                data-oid="xb6fw1_"
              >
                <Link to="/signin" data-oid="vvygld9">
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
                    data-oid="jmbib56"
                  >
                    <Building className="mr-2 h-5 w-5" data-oid="1:bamoc" />
                    Become a Partner
                  </Button>
                </Link>
                <Link to="/signin" data-oid="wg954sz">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-slate-400 dark:border-slate-300 bg-white/90 dark:bg-slate-800/80 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white hover:border-slate-500 dark:hover:border-slate-200 shadow-md hover:shadow-lg transition-all"
                    data-oid="oapdji0"
                  >
                    <Star className="mr-2 h-5 w-5" data-oid="9g2kp9i" />
                    View Demo
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" data-oid="7codi28">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-purple-200/20 dark:from-blue-900/20 dark:to-purple-900/20"
          data-oid="fvp9vpa"
        ></div>
      </div>
    </div>
  );
}
