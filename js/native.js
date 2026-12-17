/* Native extras when running inside the iOS/Android app (Capacitor). On the web every call is a quiet no-op.
   window.PDNative: isNative, haptic(), share(title, text, url), setReminder(hour|null), reminderHour() */
(function () {
  'use strict';
  var C = window.Capacitor, P = (C && C.Plugins) || {}, isNative = !!(C && C.isNativePlatform && C.isNativePlatform());
  function key() { return 'pd:v1:reminder'; }
  window.PDNative = {
    isNative: isNative,
    haptic: function () { if (isNative && P.Haptics) P.Haptics.impact({ style: 'LIGHT' }).catch(function () {}); },
    share: function (title, text, url) {
      if (isNative && P.Share) return P.Share.share({ title: title, text: text, url: url, dialogTitle: 'Share' }).catch(function () {});
      if (navigator.share) return navigator.share({ title: title, text: text, url: url }).catch(function () {});
    },
    reminderHour: function () { try { var v = localStorage.getItem(key()); return v == null ? null : +v; } catch (e) { return null; } },
    setReminder: function (hour) {
      if (!isNative || !P.LocalNotifications) return Promise.resolve(false);
      var LN = P.LocalNotifications;
      return LN.cancel({ notifications: [{ id: 1 }] }).catch(function () {}).then(function () {
        if (hour == null) { try { localStorage.removeItem(key()); } catch (e) {} return true; }
        return LN.requestPermissions().then(function (r) {
          if (r.display !== 'granted') return false;
          return LN.schedule({ notifications: [{ id: 1, title: 'PsychDrugs', body: 'Your drug cards are ready for today.', schedule: { on: { hour: hour, minute: 0 }, repeats: true, allowWhileIdle: true } }] })
            .then(function () { try { localStorage.setItem(key(), String(hour)); } catch (e) {} return true; });
        });
      });
    }
  };
})();
