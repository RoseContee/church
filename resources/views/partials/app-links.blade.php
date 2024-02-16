<div class="position-absolute w-100 mt-3" style="left: 0;">
    @if (!empty($setting['google_play_link']))
        <a href="{{ $setting['google_play_link'] }}" class="d-inline-block m-1 mb-0">
            <img src="{{ asset('public/assets/frontend/images/google-play.png') }}" alt="Google Play"
                 style="width: 120px;" />
        </a>
    @endif
    @if (!empty($setting['app_store_link']))
        <a href="{{ $setting['app_store_link'] }}" class="d-inline-block m-1 mb-0">
            <img src="{{ asset('public/assets/frontend/images/app-store.png') }}" alt="App Store"
                 style="width: 120px;" />
        </a>
    @endif
</div>
